$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$root=$PSScriptRoot
foreach($folder in 'backgrounds','connectors','indicators','cta','motion'){[IO.Directory]::CreateDirectory("$root\$folder")|Out-Null}
function canvas($w,$h){
 $script:b=[Drawing.Bitmap]::new($w,$h)
 $script:g=[Drawing.Graphics]::FromImage($b)
 $g.SmoothingMode='AntiAlias'
 $g.TextRenderingHint='AntiAliasGridFit'
 $g.InterpolationMode='HighQualityBicubic'
}
function col($hex,$a=255){[Drawing.Color]::FromArgb($a,[Drawing.ColorTranslator]::FromHtml("#$hex"))}
function ink($hex,$a=255){[Drawing.SolidBrush]::new((col $hex $a))}
function penline($hex,$width,$a=255){$p=[Drawing.Pen]::new((col $hex $a),$width);$p.StartCap='Round';$p.EndCap='Round';$p.LineJoin='Round';$p}
function grad($x,$y,$w,$h,$c1,$c2,$angle=90){[Drawing.Drawing2D.LinearGradientBrush]::new([Drawing.RectangleF]::new($x,$y,$w,$h),(col $c1),(col $c2),[single]$angle)}
function finish($name){$b.Save("$root\$name.png",[Drawing.Imaging.ImageFormat]::Png);$g.Dispose();$b.Dispose()}
function label($msg,$size,$x,$y,$color){
 $font=[Drawing.Font]::new('Segoe UI',$size,[Drawing.FontStyle]::Bold,[Drawing.GraphicsUnit]::Pixel)
 $fmt=[Drawing.StringFormat]::new();$fmt.Alignment='Center';$fmt.LineAlignment='Center'
 $g.DrawString($msg,$font,(ink $color),[Drawing.PointF]::new($x,$y),$fmt);$font.Dispose();$fmt.Dispose()
}
function pill($x,$y,$w,$h,$paint){
 $path=[Drawing.Drawing2D.GraphicsPath]::new()
 $path.AddArc($x,$y,$h,$h,90,180);$path.AddArc(($x+$w-$h),$y,$h,$h,270,180);$path.CloseFigure()
 $g.FillPath($paint,$path);$path.Dispose()
}
function arrow($x,$y,$s,$paint){
 $g.DrawLine($paint,$x-$s,$y-$s,$x,$y);$g.DrawLine($paint,$x-$s,$y+$s,$x,$y);$g.DrawLine($paint,$x-2.5*$s,$y,$x,$y)
}
function bg($h,$dark,$grid){
 if($dark){$c1='073B3B';$c2='091A29';$ac='65F4D3'}else{$c1='FFFFFF';$c2='EAF8F5';$ac='0F766E'}
 $g.FillRectangle((grad 0 0 1080 $h $c1 $c2 55),0,0,1080,$h)
 if($grid){
  $p=penline $ac 1 20
  for($x=0;$x -lt 1080;$x+=60){$g.DrawLine($p,$x,0,$x,$h)}
  for($y=0;$y -lt $h;$y+=60){$g.DrawLine($p,0,$y,1080,$y)}
  $dot=ink $ac 85
  for($x=60;$x -lt 1080;$x+=180){for($y=60;$y -lt $h;$y+=180){$g.FillEllipse($dot,$x-3,$y-3,6,6)}}
  foreach($i in 0,1){
   $t=$g.Save();if($i){$g.TranslateTransform(1080,$h);$g.RotateTransform(180)}
   foreach($j in 0,1,2){$x=60+60*$j;$y=180-60*$j;$q=penline $ac 2 75
    $g.DrawLines($q,[Drawing.Point[]]@([Drawing.Point]::new($x,0),[Drawing.Point]::new($x,$y),[Drawing.Point]::new(($x+120),($y+120)),[Drawing.Point]::new(($x+240),($y+120))))
    $g.FillEllipse((ink $ac 120),$x+234,$y+114,12,12)
   };$g.Restore($t)
  }
 }else{
  foreach($i in 0,1){
   $t=$g.Save();if($i){$g.TranslateTransform(1080,$h);$g.RotateTransform(180)}
   $g.RotateTransform(-43)
   foreach($j in 0,1,2,3,4,5){
    $y=55*$j-65;$x=-350+55*$j
    pill $x $y 590 40 (ink $ac (15+4*$j))
   }
   $g.DrawLine((penline $ac 3 85),-140,247,423,247)
   $g.FillEllipse((ink $ac 160),416,240,14,14)
   $g.Restore($t)
  }
 }
}
foreach($h in 1350,1920){foreach($tone in 'light','dark'){foreach($style in 'grid','geometry'){
 canvas 1080 $h;bg $h ($tone -eq 'dark') ($style -eq 'grid');finish "backgrounds\$style-$tone-1080x$h"
}}}
foreach($tone in 'teal','white'){
 $color=if($tone -eq 'teal'){'0F766E'}else{'FFFFFF'}
 foreach($shape in 'straight','dashed','elbow','curved','branch'){
  canvas 900 360;$p=penline $color 16
  switch($shape){
   'straight' {$g.DrawLine($p,46,180,844,180)}
   'dashed' {$p.DashPattern=[single[]]@(2,1.2);$g.DrawLine($p,46,180,805,180);$p.DashStyle='Solid'}
   'elbow' {$g.DrawLine($p,46,70,395,70);$g.DrawArc($p,335,70,120,120,270,90);$g.DrawLine($p,455,130,455,230);$g.DrawArc($p,455,170,120,120,180,-90);$g.DrawLine($p,515,290,844,290)}
   'curved' {$g.DrawBezier($p,46,290,550,290,310,70,780,70)}
   'branch' {foreach($y in 70,290){$g.DrawBezier($p,235,180,530,180,320,$y,760,$y)};$g.DrawLine($p,46,180,235,180)}
  }
  $ends=switch($shape){'branch'{70;290} 'curved'{70} 'elbow'{290} default{180}}
  foreach($y in $ends){arrow 850 $y 44 $p}
  finish "connectors\$shape-$tone"
 }
}
foreach($state in 'success','warning'){
 canvas 768 768
 if($state -eq 'success'){$high='56E59A';$low='00784F';$edge='045844'}else{$high='FF7866';$low='D62032';$edge='A31A2E'}
 $g.FillEllipse((ink $edge),56,72,656,656)
 $g.FillEllipse((grad 56 44 656 656 $high $low 70),56,44,656,656)
 $g.DrawArc((penline 'FFFFFF' 7 135),70,58,628,628,203,104)
 $g.FillEllipse((grad 104 92 560 560 $low $high 240),104,92,560,560)
 foreach($off in 10,0){
  $paint=if($off){$edge}else{'FFFFFF'};$q=penline $paint 60
  if($state -eq 'success'){$g.DrawLines($q,[Drawing.Point[]]@([Drawing.Point]::new(222,(382+$off)),[Drawing.Point]::new(331,(486+$off)),[Drawing.Point]::new(548,(262+$off))))}
  else{$g.DrawLine($q,384,202+$off,384,404+$off);$g.FillEllipse((ink $paint),350,486+$off,68,68)}
 }
 finish "indicators\$state"
}
foreach($item in @('website|Visit kriyato.in','whatsapp|Message us on WhatsApp','demo|Explore the demo','project|Discuss your project')){
 $id,$msg=$item.Split('|')
 foreach($tone in 'teal','white'){
  canvas 1200 240
  $fg=if($tone -eq 'teal'){'FFFFFF'}else{'0F766E'}
  $fill=if($tone -eq 'teal'){grad 12 12 1176 216 '0F766E' '075750' 10}else{ink 'FFFFFF'}
  pill 12 12 1176 216 $fill
  label $msg 68 530 116 $fg
  arrow 1065 120 30 (penline $fg 10)
  finish "cta\$id-$tone"
 }
}
