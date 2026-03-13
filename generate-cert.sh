#!/bin/bash

# Script to generate self-signed SSL certificates for development

echo "Generating self-signed SSL certificate for localhost..."

# Create certs directory if it doesn't exist
mkdir -p certs

# Generate private key and certificate
openssl req -x509 -newkey rsa:4096 \
    -keyout certs/key.pem \
    -out certs/cert.pem \
    -days 365 \
    -nodes \
    -subj "/C=US/ST=Development/L=Local/O=Dev/OU=Development/CN=localhost"

echo "SSL certificate generated successfully!"
echo "Key: certs/key.pem"
echo "Certificate: certs/cert.pem"
echo ""
echo "Note: You may need to accept the certificate in your browser"
echo "or add it to your system's trusted certificates."
