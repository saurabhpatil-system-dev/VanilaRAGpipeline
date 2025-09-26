variable "project_id" {
  description = "GCP project ID"
  type        = string
  sensitive   = true
}

variable "region" {
  description = "GCP region"
  type        = string
  default     = "us-central1"
}

variable "zone" {
  description = "GCP zone"
  type        = string
  default     = "us-central1-f"
}

variable "subnetwork" {
  description = "Full self link or project/region/subnetworks/name for the subnetwork"
  type        = string
  sensitive   = true
}

variable "service_account_email" {
  description = "Service account email for the instance"
  type        = string
  sensitive   = true
}

variable "machine_type" {
  description = "Machine type for the instance"
  type        = string
  default     = "n2-standard-4"
}

variable "instance_name" {
  description = "Compute instance name"
  type        = string
  default     = "weaviate-ollama-node"
}

variable "boot_image" {
  description = "Boot disk image"
  type        = string
  default     = "projects/cos-cloud/global/images/cos"
}

variable "boot_size_gb" {
  description = "Boot disk size in GB"
  type        = number
  default     = 50
}


