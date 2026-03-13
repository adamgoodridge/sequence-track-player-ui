# if certs directory does not exist, create it
if [ ! -d "./certs" ]; then
  mkdir ./certs
fi

if [ ! -f "./certs/cert.crt" ] || [ ! -f "./certs/key.pem" ]; then
  echo "Creating self-signed certificate..."
  mkdir -p ./certs
  openssl req -x509 -nodes -days 365 -newkey rsa:2048 -keyout ./certs/key.pem -out ./certs/cert.crt -subj "/CN=localhost"
  echo "Self-signed certificate created at ./certs/cert.crt and ./certs/key.pem"
else
  echo "Certificate already exists at ./certs/cert.crt and ./certs/cert.pem"
fi