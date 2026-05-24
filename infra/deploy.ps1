param(
  [string]$Profile = "autonexus-stage-dev",
  [string]$Region = "ap-southeast-2",
  [string]$StackName = "autonexus-dev"
)

$ErrorActionPreference = "Stop"

if ($Profile -ne "autonexus-stage-dev") {
  throw "Refusing to deploy with profile '$Profile'. Use autonexus-stage-dev only."
}

Push-Location (Join-Path $PSScriptRoot "..")
try {
  npm.cmd run build --workspace backend

  sam.cmd build `
    --template-file infra/template.yaml `
    --region $Region `
    --profile $Profile

  $secretBytes = New-Object byte[] 48
  $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
  $rng.GetBytes($secretBytes)
  $jwtSecret = [Convert]::ToBase64String($secretBytes)
  $rng.Dispose()

  sam.cmd deploy `
    --stack-name $StackName `
    --region $Region `
    --profile $Profile `
    --resolve-s3 `
    --capabilities CAPABILITY_IAM `
    --parameter-overrides "JwtSecret=$jwtSecret" `
    --no-confirm-changeset `
    --no-fail-on-empty-changeset `
    --tags Project=AutoNexus Environment=Dev ManagedBy=Codex

  $outputs = aws cloudformation describe-stacks `
    --stack-name $StackName `
    --region $Region `
    --profile $Profile `
    --query "Stacks[0].Outputs" `
    --output json | ConvertFrom-Json

  $apiUrl = ($outputs | Where-Object { $_.OutputKey -eq "ApiUrl" }).OutputValue
  $bucket = ($outputs | Where-Object { $_.OutputKey -eq "FrontendBucketName" }).OutputValue
  $frontendUrl = ($outputs | Where-Object { $_.OutputKey -eq "FrontendUrl" }).OutputValue

  $env:VITE_API_BASE_URL = $apiUrl
  npm.cmd run build --workspace frontend

  aws s3 sync frontend/dist "s3://$bucket" `
    --delete `
    --region $Region `
    --profile $Profile

  Write-Host "ApiUrl=$apiUrl"
  Write-Host "FrontendUrl=$frontendUrl"
}
finally {
  Pop-Location
}
