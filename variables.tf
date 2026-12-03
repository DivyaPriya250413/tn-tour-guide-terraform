variable "aws_region" {
  description = "AWS region where the S3 bucket is created."
  type        = string
  default     = "ap-south-1" # Mumbai
}

variable "bucket_name_prefix" {
  description = "Prefix for the S3 bucket name. A random suffix is added so the name is globally unique. Use lowercase letters, numbers and hyphens only."
  type        = string
  default     = "tamilnadu-tour-guide"

  validation {
    condition     = can(regex("^[a-z0-9][a-z0-9-]{1,50}[a-z0-9]$", var.bucket_name_prefix))
    error_message = "bucket_name_prefix must be 3-52 characters: lowercase letters, numbers and hyphens, starting and ending with a letter or number."
  }
}

variable "environment" {
  description = "Environment tag (dev, test, prod)."
  type        = string
  default     = "dev"
}
