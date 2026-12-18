param([string]$FfmpegPath)
$repo = Split-Path -Parent $PSScriptRoot
$dir = Join-Path $repo 'marketing\ads\launch\01-operations\v2'
$ffmpeg = if ($FfmpegPath) { $FfmpegPath } else { (Get-Command ffmpeg -ErrorAction SilentlyContinue).Source }
if (-not $ffmpeg -or -not (Test-Path -LiteralPath $ffmpeg)) { throw 'Pass -FfmpegPath with an installed FFmpeg executable' }

for ($i=1; $i -le 4; $i++) {
    $source = Join-Path $dir ('reel-'+$i+'.png')
    $part = Join-Path $dir ('smooth-scene-'+$i+'.mp4')
    & $ffmpeg -y -hide_banner -loglevel error -loop 1 -framerate 30 -i $source -t 4.7 `
        -vf "zoompan=z='min(zoom+0.00022,1.035)':d=1:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1080x1920:fps=30,format=yuv420p" `
        -r 30 -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -an $part
    if ($LASTEXITCODE -ne 0) { throw "Scene $i failed" }
}

for ($i=1; $i -le 3; $i++) {
    $outgoing = Join-Path $dir ('smooth-scene-'+$i+'.mp4')
    $incoming = Join-Path $dir ('smooth-scene-'+($i+1)+'.mp4')
    $last = Join-Path $dir ('smooth-last-'+$i+'.png')
    $first = Join-Path $dir ('smooth-first-'+($i+1)+'.png')
    & $ffmpeg -y -hide_banner -loglevel error -i $outgoing -ss 4.66 -frames:v 1 $last
    if ($LASTEXITCODE -ne 0) { throw "Last frame $i failed" }
    & $ffmpeg -y -hide_banner -loglevel error -i $incoming -frames:v 1 $first
    if ($LASTEXITCODE -ne 0) { throw "First frame $($i+1) failed" }
    $transition = Join-Path $dir ('smooth-transition-'+$i+'.mp4')
    & $ffmpeg -y -hide_banner -loglevel error -loop 1 -framerate 30 -i $last -loop 1 -framerate 30 -i $first -t 0.4 `
        -filter_complex "[0:v][1:v]blend=all_expr='if(lt(X/W,T/0.4),B,A)',format=yuv420p[out]" `
        -map '[out]' -r 30 -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -an $transition
    if ($LASTEXITCODE -ne 0) { throw "Transition $i failed" }
}

$concat = Join-Path $dir 'smooth-parts.txt'
$sequence = @()
for ($i=1; $i -le 4; $i++) {
    $sequence += "file '$((Join-Path $dir ('smooth-scene-'+$i+'.mp4')).Replace('\','/'))'"
    if ($i -lt 4) { $sequence += "file '$((Join-Path $dir ('smooth-transition-'+$i+'.mp4')).Replace('\','/'))'" }
}
$sequence | Set-Content -LiteralPath $concat -Encoding ascii
$output = Join-Path $dir 'kriyato-ad-01-operations-20s-smooth.mp4'
& $ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i $concat -c copy -movflags +faststart $output
if ($LASTEXITCODE -ne 0) { throw 'Final export failed' }
Write-Output $output
