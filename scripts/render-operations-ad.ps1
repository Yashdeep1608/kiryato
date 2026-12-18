Add-Type -AssemblyName System.Drawing
Add-Type -AssemblyName PresentationCore

$repo = Split-Path -Parent $PSScriptRoot
$out = Join-Path $repo 'marketing\ads\launch\01-operations'
New-Item -ItemType Directory -Path $out -Force | Out-Null
$logoPath = Join-Path $repo 'public\assets\logos\logo3.png'

function Color([string]$hex) { [System.Drawing.ColorTranslator]::FromHtml($hex) }
function RoundRect($g, $brush, [float]$x, [float]$y, [float]$w, [float]$h, [float]$r) {
    $p = [System.Drawing.Drawing2D.GraphicsPath]::new()
    $d = 2 * $r
    $p.AddArc($x,$y,$d,$d,180,90)
    $p.AddArc(($x+$w-$d),$y,$d,$d,270,90)
    $p.AddArc(($x+$w-$d),($y+$h-$d),$d,$d,0,90)
    $p.AddArc($x,($y+$h-$d),$d,$d,90,90)
    $p.CloseFigure()
    $g.FillPath($brush,$p)
    $p.Dispose()
}
function Text($g,[string]$value,[float]$x,[float]$y,[float]$w,[float]$h,[int]$size,[bool]$bold,$color) {
    $style = if ($bold) { [System.Drawing.FontStyle]::Bold } else { [System.Drawing.FontStyle]::Regular }
    $font = [System.Drawing.Font]::new('Segoe UI',[float]$size,$style,[System.Drawing.GraphicsUnit]::Pixel)
    $brush = [System.Drawing.SolidBrush]::new($color)
    $fmt = [System.Drawing.StringFormat]::new()
    $fmt.Trimming = [System.Drawing.StringTrimming]::None
    $g.DrawString($value,$font,$brush,[System.Drawing.RectangleF]::new($x,$y,$w,$h),$fmt)
    $fmt.Dispose(); $brush.Dispose(); $font.Dispose()
}

$slides = @(
    @{ kind='hero'; eyebrow='OPERATIONS  /  DIGITAL SYSTEMS'; title="Your business has`ngrown. Has your`nprocess kept up?"; sub='Turn one slow, manual workflow into a clearer way to work.'; flow=@('Spreadsheets','Messages','Approvals') },
    @{ kind='problem'; eyebrow='THE FRICTION'; title="Too many handoffs.`nToo little visibility."; sub='When work moves between sheets, inboxes and people, it gets harder to see what is next.'; flow=@('Request arrives','Copied by hand','Status gets lost') },
    @{ kind='solution'; eyebrow='A PRACTICAL FIRST PROJECT'; title="Start with one`nimportant workflow."; sub='We map the process, define the first improvement and build a working release around it.'; flow=@('Map','Build','Review') },
    @{ kind='cta'; eyebrow="LET'S TALK ABOUT YOUR WORKFLOW"; title="Which process slows`nyour team down?"; sub='Share the process you want to improve. We will discuss a focused first scope.'; cta='Discuss your workflow' }
)

$mint = Color '#80e7d8'
$dark = Color '#071c25'
$white = Color '#ecfaf7'
$ink = Color '#0a303b'
$logo = [System.Drawing.Image]::FromFile($logoPath)
for ($i=0; $i -lt $slides.Count; $i++) {
    $s = $slides[$i]
    $light = $s.kind -eq 'problem'
    $bmp = [System.Drawing.Bitmap]::new(1080,1350)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
    $bg1 = if ($light) { Color '#edf5f2' } else { Color '#071c25' }
    $bg2 = if ($light) { Color '#dcefeb' } else { Color '#14505a' }
    $grad = [System.Drawing.Drawing2D.LinearGradientBrush]::new([System.Drawing.Rectangle]::new(0,0,1080,1350),$bg1,$bg2,30)
    $g.FillRectangle($grad,0,0,1080,1350); $grad.Dispose()

    $ringColor = if ($light) { [System.Drawing.Color]::FromArgb(38,8,140,128) } else { [System.Drawing.Color]::FromArgb(52,128,231,216) }
    $ringPen = [System.Drawing.Pen]::new($ringColor,2)
    foreach ($r in @(240,315,390)) { $g.DrawEllipse($ringPen,(770-$r),(420-$r),2*$r,2*$r) }
    $ringPen.Dispose()

    $g.DrawImage($logo,76,66,57,57)
    Text $g 'KRIYATO' 147 76 285 55 31 $true $(if ($light) {$ink} else {$white})
    Text $g '.' 322 76 25 55 31 $true $mint
    Text $g 'FOR GROWING COMPANIES' 640 87 390 40 16 $true $(if ($light) {Color '#407b75'} else {Color '#9ed8d0'})
    $linePen = [System.Drawing.Pen]::new($(if ($light) {[System.Drawing.Color]::FromArgb(90,10,97,83)} else {[System.Drawing.Color]::FromArgb(90,155,214,204)}),1)
    $g.DrawLine($linePen,78,140,1002,140)
    $g.DrawLine($linePen,78,1230,1002,1230)
    $linePen.Dispose()

    Text $g $s.eyebrow 78 260 920 42 20 $true $(if ($light) {Color '#078d80'} else {$mint})
    Text $g $s.title 72 328 940 290 76 $true $(if ($light) {$ink} else {$white})
    Text $g $s.sub 78 650 830 170 31 $false $(if ($light) {Color '#4f6c6b'} else {Color '#c4d9d8'})

    if ($s.flow) {
        for ($j=0; $j -lt 3; $j++) {
            $x = 78 + $j*316
            $card = [System.Drawing.SolidBrush]::new($(if ($light) {[System.Drawing.Color]::White} else {Color '#0c4650'}))
            RoundRect $g $card $x 951 285 128 15
            $card.Dispose()
            Text $g ('0'+($j+1)) ($x+20) 970 250 28 17 $true $(if ($light) {Color '#078d80'} else {$mint})
            Text $g $s.flow[$j] ($x+20) 1010 250 50 22 $true $(if ($light) {$ink} else {$white})
            if ($j -lt 2) { Text $g '→' ($x+284) 993 40 45 29 $false $(if ($light) {Color '#078d80'} else {$mint}) }
        }
    } else {
        $button = [System.Drawing.SolidBrush]::new($mint)
        RoundRect $g $button 78 931 444 84 13
        $button.Dispose()
        Text $g $s.cta 105 950 355 49 26 $true $ink
        Text $g '↗' 474 945 42 51 31 $true $ink
    }
    Text $g 'kriyato.in' 78 1250 300 45 20 $true $(if ($light) {Color '#55817d'} else {Color '#9fc2c1'})
    Text $g ('SWIPE  →  '+($i+1)+' / 4') 827 1250 180 45 18 $true $(if ($light) {Color '#55817d'} else {Color '#9fc2c1'})
    $file = Join-Path $out ('slide-'+($i+1)+'.png')
    $bmp.Save($file,[System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose(); $bmp.Dispose()
    Write-Output $file
}
$logo.Dispose()

# WPF encodes the same slide sequence as a four-frame GIF preview.
$encoder = [System.Windows.Media.Imaging.GifBitmapEncoder]::new()
for ($i=1; $i -le 4; $i++) {
    $path = Join-Path $out ('slide-'+$i+'.png')
    $image = [System.Windows.Media.Imaging.BitmapImage]::new()
    $image.BeginInit()
    $image.UriSource = [Uri]::new($path)
    $image.CacheOption = [System.Windows.Media.Imaging.BitmapCacheOption]::OnLoad
    $image.EndInit()
    $scaled = [System.Windows.Media.Imaging.TransformedBitmap]::new($image,[System.Windows.Media.ScaleTransform]::new(0.5,0.5))
    $encoder.Frames.Add([System.Windows.Media.Imaging.BitmapFrame]::Create($scaled))
}
$gifPath = Join-Path $out 'operations-slides.gif'
$stream = [System.IO.File]::Create($gifPath)
$encoder.Save($stream)
$stream.Dispose()
Write-Output $gifPath
