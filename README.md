# Tamil Nadu Tour Guide - S3 static website with Terraform

## Prerequisites
- Terraform >= 1.5
- AWS CLI configured (`aws configure`) with permission for S3

## Deploy
```bash
terraform init
terraform validate
terraform plan
terraform apply        # type "yes" to confirm
```
When apply finishes, open the `website_url` output in your browser.

## Update the site
Edit files inside `website/`, then run `terraform apply` again. Only changed files are re-uploaded.

## Remove everything
```bash
terraform destroy
```

## Notes
- S3 website endpoints serve HTTP only. For HTTPS and a custom domain, put CloudFront in front of the bucket.
- The bucket is public on purpose (static website hosting). Do not put private files in `website/`.
- The AI trip planner is the PartyRock app linked from the site.
