Add-Type -AssemblyName System.Drawing

$repo = Split-Path -Parent $PSScriptRoot
$source = Join-Path $repo 'marketing\ads\launch\01-operations'
$out = Join-Path $source 'v2'
New-Item -ItemType Directory -Path $out -Force | Out-Null
$logo = [System.Drawing.Image]::FromFile((Join-Path $repo 'public\assets\logos\logo3.png'))

function C([string]$hex) { [System.Drawing.ColorTranslator]::FromHtml($hex) }
function DrawText($g,[string]$value,[float]$x,[float]$y,[float]$w,[float]$h,[float]$size,[bool]$bold,$color) {
    $style = if ($bold) { [System.Drawing.FontStyle]::Bold } else { [System.Drawing.FontStyle]::Regular }
    $font = [System.Drawing.Font]::new('Segoe UI',$size,$style,[System.Drawing.GraphicsUnit]::Pixel)
    $brush = [System.Drawing.SolidBrush]::new($color)
    $g.DrawString($value,$font,$brush,[System.Drawing.RectangleF]::new($x,$y,$w,$h))
    $brush.Dispose(); $font.Dispose()
}
function RoundRect($g,$brush,[float]$x,[float]$y,[float]$w,[float]$h,[float]$r) {
    $p = [System.Drawing.Drawing2D.GraphicsPath]::new()
    $d = 2*$r
    $p.AddArc($x,$y,$d,$d,180,90); $p.AddArc(($x+$w-$d),$y,$d,$d,270,90)
    $p.AddArc(($x+$w-$d),($y+$h-$d),$d,$d,0,90); $p.AddArc($x,($y+$h-$d),$d,$d,90,90)
    $p.CloseFigure(); $g.FillPath($brush,$p); $p.Dispose()
}
function DrawPhotoCover($g,$img,[int]$w,[int]$h) {
    $targetRatio = $w/$h; $sourceRatio = $img.Width/$img.Height
    if ($sourceRatio -gt $targetRatio) { $sw=[int]($img.Height*$targetRatio); $sh=$img.Height; $sx=[int](($img.Width-$sw)/2); $sy=0 }
    else { $sw=$img.Width; $sh=[int]($img.Width/$targetRatio); $sx=0; $sy=[int](($img.Height-$sh)/2) }
    $g.DrawImage($img,[System.Drawing.Rectangle]::new(0,0,$w,$h),[System.Drawing.Rectangle]::new($sx,$sy,$sw,$sh),[System.Drawing.GraphicsUnit]::Pixel)
}
function Render($slide,[int]$number,[bool]$video) {
    $w=1080; $h=if($video){1920}else{1350}
    $bmp=[System.Drawing.Bitmap]::new($w,$h)
    $g=[System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode=[System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint=[System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
    if ($slide.photo) {
        $img=[System.Drawing.Image]::FromFile((Join-Path $source $slide.photo))
        DrawPhotoCover $g $img $w $h
        $img.Dispose()
    } else { $g.Clear((C '#071c25')) }

    # Photo-darkening and readable headline area. Generated photographs contain no brand text.
    $topHeight=if($video){1100}else{790}
    $top=[System.Drawing.Drawing2D.LinearGradientBrush]::new([System.Drawing.Rectangle]::new(0,0,$w,$topHeight),[System.Drawing.Color]::FromArgb(210,4,22,31),[System.Drawing.Color]::FromArgb(0,4,22,31),90)
    $g.FillRectangle($top,0,0,$w,$topHeight); $top.Dispose()
    $bottom=[System.Drawing.Drawing2D.LinearGradientBrush]::new([System.Drawing.Rectangle]::new(0,($h-390),$w,390),[System.Drawing.Color]::FromArgb(0,4,22,31),[System.Drawing.Color]::FromArgb(220,4,22,31),90)
    $g.FillRectangle($bottom,0,($h-390),$w,390); $bottom.Dispose()
    if ($number -eq 4) {
        $veil=[System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(135,4,22,31))
        $g.FillRectangle($veil,0,0,$w,$h); $veil.Dispose()
    }

    $brandY=if($video){270}else{75}
    $g.DrawImage($logo,80,$brandY,62,62)
    DrawText $g 'KRIYATO' 158 ($brandY+8) 300 60 31 $true (C '#eaf9f6')
    DrawText $g '.' 329 ($brandY+8) 28 60 31 $true (C '#80e7d8')
    $line=[System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb(120,128,231,216),2)
    $lineY=$brandY+89; $g.DrawLine($line,80,$lineY,1000,$lineY); $line.Dispose()

    $eyebrowY=if($video){420}else{206}
    DrawText $g ('0'+$number+'  /  OPERATIONS') 80 $eyebrowY 800 45 21 $true (C '#80e7d8')
    $headlineY=if($video){480}else{266}
    $headlineSize=if($video){84}else{75}
    DrawText $g $slide.title 74 $headlineY 940 290 $headlineSize $true (C '#f2fcfa')
    $subY=if($video){740}else{535}
    DrawText $g $slide.sub 80 $subY 875 175 31 $false (C '#d5eae7')

    if ($number -lt 4) {
        $chipY=if($video){1100}else{990}
        $chip=[System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(207,8,48,57))
        RoundRect $g $chip 80 $chipY 760 93 17
        $chip.Dispose()
        $icon=[System.Drawing.SolidBrush]::new((C '#80e7d8'))
        $g.FillEllipse($icon,103,($chipY+27),38,38); $icon.Dispose()
        DrawText $g $slide.chip 160 ($chipY+24) 650 48 24 $true (C '#eefaf7')
    } else {
        $buttonY=if($video){1010}else{915}
        $button=[System.Drawing.SolidBrush]::new((C '#80e7d8'))
        RoundRect $g $button 80 $buttonY 540 88 17
        $button.Dispose()
        DrawText $g 'TALK TO KRIYATO  ↗' 111 ($buttonY+23) 480 50 27 $true (C '#092c32')
        DrawText $g 'Or enquire at kriyato.in' 82 ($buttonY+125) 700 50 25 $true (C '#eaf9f6')
    }
    $footerY=if($video){1774}else{1254}
    DrawText $g 'DIGITAL WORKFLOWS  /  KRIYATO' 80 $footerY 710 50 18 $true (C '#b9d7d2')
    DrawText $g ($number.ToString()+' / 4') 926 $footerY 100 50 18 $true (C '#b9d7d2')

    $file=Join-Path $out (('reel-' -f $number)+$number+'.png')
    if (-not $video) { $file=Join-Path $out ('carousel-'+$number+'.png') }
    $bmp.Save($file,[System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose(); $bmp.Dispose()
    Write-Output $file
}

$slides=@(
    @{photo='photo-01-fragmented.png';title="Business grows.`nManual work follows.";sub='When the team scales, scattered handoffs can slow the work.';chip='SHEETS  →  MESSAGES  →  APPROVALS'},
    @{photo='photo-02-handoffs.png';title="Too many handoffs.`nNo clear next step.";sub='The same request moves across people and tools without one shared view.';chip='REPEATED UPDATES. UNCLEAR OWNERSHIP.'},
    @{photo='photo-03-connected.png';title="One workflow.`nClear ownership.";sub='Map the process. Build one useful improvement. Review it with your team.';chip='MAP  →  BUILD  →  REVIEW'},
    @{photo='photo-03-connected.png';title="Let's improve one`nprocess first.";sub='Tell us which process slows your team most. We will discuss a focused first step.'}
)
for ($i=0;$i -lt 4;$i++) { Render $slides[$i] ($i+1) $false; Render $slides[$i] ($i+1) $true }
$logo.Dispose()
