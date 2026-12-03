output "bucket_name" {
  description = "Name of the S3 bucket."
  value       = aws_s3_bucket.site.id
}

output "website_url" {
  description = "Open this URL in your browser (S3 website endpoints are HTTP only)."
  value       = "http://${aws_s3_bucket_website_configuration.site.website_endpoint}"
}

output "uploaded_files" {
  description = "Files uploaded to the bucket."
  value       = sort(keys(aws_s3_object.site_files))
}
