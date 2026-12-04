# Deployment

### Note

Local and GKE manifests have been split to separate directories.

This is due to potential conflicts with progress expected in materials compared to my current progress with exercises. I couldn't claim free GKE credits for while, leaving me to go ahead with later exercises. This feels overall clearer option right now, with potential merging of manifests when GKE part is done.

## Before deployment

### Namespace and gateway

Some or all manifests require following resources to be present in the cluster.
- `exercises` namespace
- `exercises-gateway` gateway

Apply command below to create them if necessary.

```
kubectl apply -k ../.
```

### Decrypt secrets

#### Local

```
export SOPS_AGE_KEY_FILE=$(pwd)/key.txt
sops --decrypt manifests/secrets.enc.yaml > manifests/secrets.yaml
```

#### GKE

```
export SOPS_AGE_KEY_FILE=$(pwd)/key.txt
sops --decrypt gke-manifests/secrets.enc.yaml > gke-manifests/secrets.yaml
```


## Local deployment

```
kubectl apply -f manifests/
```

## GKE deployment

Deploying to Google Cloud requires at least following
- [Google account with MFA](https://docs.cloud.google.com/docs/authentication/mfa-requirement)
- A [Google Cloud project](https://developers.google.com/workspace/guides/create-project) with [active billing account](https://docs.cloud.google.com/billing/docs/how-to/verify-billing-enabled#confirm_billing_is_enabled_on_a_project)
- [gcloud client](https://docs.cloud.google.com/sdk/docs/install-sdk) with [kubectl and gke-gcloud-auth-plugin components](https://docs.cloud.google.com/sdk/docs/components)
- [kubectl configured and connected to gcloud project](https://docs.cloud.google.com/kubernetes-engine/docs/how-to/cluster-access-for-kubectl)

```
kubectl apply -k .
```
