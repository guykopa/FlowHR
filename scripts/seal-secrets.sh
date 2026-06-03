#!/usr/bin/env bash
# seal-secrets.sh — Encrypt K8s secrets with kubeseal and write SealedSecret YAMLs.
#
# Prerequisites:
#   - kubeseal CLI installed (https://github.com/bitnami-labs/sealed-secrets)
#   - kubectl configured and pointing to the target cluster
#   - Sealed Secrets controller running in the cluster (see k8s/sealed-secrets/controller.yaml)
#
# Usage:
#   export DB_USERNAME=flowhrs
#   export DB_PASSWORD=<real-password>
#   export JWT_SECRET=<real-jwt-secret>
#   export EMPLOYEE_DB_URL=jdbc:postgresql://postgres-employees:5432/hr_employees
#   export LEAVE_DB_URL=jdbc:postgresql://postgres-leaves:5432/hr_leaves
#   export EXPENSE_DB_URL=jdbc:postgresql://postgres-expenses:5432/hr_expenses
#   export NOTIF_DB_URL=jdbc:postgresql://postgres-notifs:5432/hr_notifs
#   ./scripts/seal-secrets.sh
#
# Output: k8s/<service>/sealed-secret.yaml (safe to commit to git)

set -euo pipefail

NAMESPACE="${NAMESPACE:-default}"
CONTROLLER_NAME="${CONTROLLER_NAME:-sealed-secrets}"
CONTROLLER_NS="${CONTROLLER_NS:-sealed-secrets}"

seal() {
  local name="$1"
  local output_dir="$2"
  shift 2
  local -a literals=("$@")

  local args=()
  for lit in "${literals[@]}"; do
    args+=(--from-literal="$lit")
  done

  echo "Sealing $name → $output_dir/sealed-secret.yaml"
  kubectl create secret generic "$name" \
    --namespace "$NAMESPACE" \
    "${args[@]}" \
    --dry-run=client -o yaml \
    | kubeseal \
        --controller-name "$CONTROLLER_NAME" \
        --controller-namespace "$CONTROLLER_NS" \
        --format yaml \
        > "$output_dir/sealed-secret.yaml"
}

seal "api-gateway-secret" "k8s/api-gateway" \
  "JWT_SECRET=${JWT_SECRET}"

seal "employee-service-secret" "k8s/employee-service" \
  "DB_URL=${EMPLOYEE_DB_URL}" \
  "DB_USERNAME=${DB_USERNAME}" \
  "DB_PASSWORD=${DB_PASSWORD}"

seal "leave-service-secret" "k8s/leave-service" \
  "DB_URL=${LEAVE_DB_URL}" \
  "DB_USERNAME=${DB_USERNAME}" \
  "DB_PASSWORD=${DB_PASSWORD}"

seal "expense-service-secret" "k8s/expense-service" \
  "DB_URL=${EXPENSE_DB_URL}" \
  "DB_USERNAME=${DB_USERNAME}" \
  "DB_PASSWORD=${DB_PASSWORD}"

seal "notification-service-secret" "k8s/notification-service" \
  "DB_URL=${NOTIF_DB_URL}" \
  "DB_USERNAME=${DB_USERNAME}" \
  "DB_PASSWORD=${DB_PASSWORD}"

echo ""
echo "Done. Review and commit the sealed-secret.yaml files:"
find k8s/ -name 'sealed-secret.yaml' | sort
