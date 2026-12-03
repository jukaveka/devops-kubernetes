# Deployment

```
kubectl create namespace exercises
kubectl apply -f manifests/
```

## GKE deployment

At this point, the manifests folder has resources from exercises beyond Chapter 4.
I've set up separate manifests folder for GKE, so I can follow the changes and maybe keep the credits used down.

You need to have
- [Google account with MFA](https://docs.cloud.google.com/docs/authentication/mfa-requirement)
- A [Google Cloud project](https://developers.google.com/workspace/guides/create-project) with [active billing account](https://docs.cloud.google.com/billing/docs/how-to/verify-billing-enabled#confirm_billing_is_enabled_on_a_project)
- [gcloud client](https://docs.cloud.google.com/sdk/docs/install-sdk) with [kubectl and gke-gcloud-auth-plugin components](https://docs.cloud.google.com/sdk/docs/components)
- [kubectl configured and connected to gcloud project](https://docs.cloud.google.com/kubernetes-engine/docs/how-to/cluster-access-for-kubectl)

```
kubectl create namespace exercises
kubectl apply -f gke-manifests/
```