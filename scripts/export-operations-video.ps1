param([string]$FfmpegPath)
$repo = Split-Path -Parent $PSScriptRoot
$dir = Join-Path $repo 'marketing\ads\launch\01-operations\v2'
$ffmpeg = if ($FfmpegPath) { $FfmpegPath } else { (Get-Command ffmpeg -ErrorAction SilentlyContinue).Source }
if (-not $ffmpeg -or -not (Test-Path -LiteralPath $ffmpeg)) { throw 'Pass -FfmpegPath with an installed FFmpeg executable' }

for ($i=1; $i -le 4; $i++) {
    $source = Join-Path $dir ('reel-'+$i+'.png')
    $part = Join-Path $dir ('part-'+$i+'.mp4')
    & $ffmpeg -y -hide_banner -loglevel error -loop 1 -framerate 30 -i $source -t 5 `
        -vf "zoompan=z='min(zoom+0.00022,1.035)':d=1:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1080x1920:fps=30,fade=t=in:st=0:d=0.3,fade=t=out:st=4.65:d=0.35,format=yuv420p" `
        -r 30 -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -an $part
    if ($LASTEXITCODE -ne 0) { throw "Clip $i failed" }
}
$concat = Join-Path $dir 'parts.txt'
@(1..4 | ForEach-Object { "file '$((Join-Path $dir ('part-'+$_+'.mp4')).Replace('\','/'))'" }) | Set-Content -LiteralPath $concat -Encoding ascii
$output = Join-Path $dir 'kriyato-ad-01-operations-20s.mp4'
& $ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i $concat -c copy -movflags +faststart $output
if ($LASTEXITCODE -ne 0) { throw 'Final video export failed' }
Write-Output $output
