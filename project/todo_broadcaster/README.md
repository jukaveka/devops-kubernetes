# NATS server

### Install NATS server (Linux)

Instructions based on [NATS documentation](https://docs.nats.io/concepts/getting-started/).

```
curl -sf https://binaries.nats.dev/nats-io/nats-server/v2@latest | sh
sudo mv nats-server /usr/local/bin/
```

### Start NATS server (Linux)

```
nats-server
```

# Deployment

```
kubectl apply -f manifests/
```
