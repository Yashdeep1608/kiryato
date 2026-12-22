$ErrorActionPreference='Stop'
. "$PSScriptRoot\render.ps1"
$encoder=(Resolve-Path "$root\..\..\ads\launch\tools\package\ffmpeg.exe").Path
$mark=[Drawing.Image]::FromFile((Resolve-Path "$root\..\..\..\public\assets\logos\logo3.png").Path)
$cta=[Drawing.Image]::FromFile("$root\cta\website-white.png")
function ease($n){$n=[Math]::Min(1.0,[Math]::Max(0.0,[double]$n));return $n*$n*(3-2*$n)}
foreach($mode in 'intro','outro'){
 $intro=$mode -eq 'intro'
 $frames=if($intro){60}else{90}
 $base=[Drawing.Image]::FromFile("$root\backgrounds\grid-dark-1080x1920.png")
 $proc=[Diagnostics.Process]::new()
 $proc.StartInfo.FileName=$encoder
 $proc.StartInfo.Arguments="-hide_banner -loglevel error -y -f image2pipe -framerate 30 -vcodec png -i pipe:0 -an -c:v libx264 -threads 3 -preset veryfast -crf 16 -pix_fmt yuv420p -movflags +faststart `"$root\motion\logo-$mode.mp4`""
 $proc.StartInfo.UseShellExecute=$false
 $proc.StartInfo.CreateNoWindow=$true
 $proc.StartInfo.RedirectStandardInput=$true
 [void]$proc.Start()
 $pipe=$proc.StandardInput.BaseStream
 try{
 for($i=0;$i -lt $frames;$i++){
  canvas 1080 1920
  $g.DrawImageUnscaled($base,0,0)
  $t=$i/30.0
  $p=ease ($t/0.6)
  $q=ease (($t-0.33)/0.45)
  $r=ease (($t-0.65)/0.37)
  $w=320*(0.73+0.27*$p)
  $y=if($intro){810}else{715}
  $state=$g.Save()
  $g.TranslateTransform(540,$y+65*(1-$p))
  $g.RotateTransform(-13*(1-$p))
  $g.SetClip([Drawing.RectangleF]::new(-180,-180,360*$p,360))
  $g.DrawImage($mark,[Drawing.RectangleF]::new(-$w/2,-$w*0.48,$w,$w*0.96))
  $g.Restore($state)
  if($q -gt 0){
   $g.SetClip([Drawing.Rectangle]::new(0,($y+180),1080,135))
   label 'Kriyato' 108 540 ($y+244+128*(1-$q)) 'FFFFFF'
   $g.ResetClip()
  }
  if($r -gt 0){
   if($intro){
    $g.SetClip([Drawing.Rectangle]::new(0,($y+320),1080,70))
    label 'IT SOLUTIONS' 40 540 ($y+350+75*(1-$r)) '7EE3D0';$g.ResetClip()
   }else{
    $g.DrawImage($cta,[Drawing.RectangleF]::new((540-318*$r),($y+436-64*$r),(636*$r),(127.2*$r)))
   }
  }
  $ms=[IO.MemoryStream]::new()
  $b.Save($ms,[Drawing.Imaging.ImageFormat]::Png);$ms.WriteTo($pipe);$ms.Dispose();$g.Dispose();$b.Dispose()
 }
 }finally{$pipe.Close();$proc.WaitForExit();$base.Dispose()}
 if($proc.ExitCode -ne 0){throw 'Video encoding failed'}
 $proc.Dispose()
}
$mark.Dispose();$cta.Dispose()
