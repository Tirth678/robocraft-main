FROM oven/bun:1.2.22

WORKDIR /app

COPY package.json bun.lock ./
COPY apps/api-gateway/package.json apps/api-gateway/
COPY apps/web/package.json apps/web/
COPY apps/admin/package.json apps/admin/
COPY apps/customer-frontend/package.json apps/customer-frontend/
COPY services/auth-service/package.json services/auth-service/
COPY services/inventory-service/package.json services/inventory-service/
COPY services/cart-service/package.json services/cart-service/
COPY services/billing-service/package.json services/billing-service/
COPY services/email-service/package.json services/email-service/
COPY services/admin-service/package.json services/admin-service/
COPY packages/database/package.json packages/database/
COPY packages/shared-types/package.json packages/shared-types/
COPY packages/shared-utils/package.json packages/shared-utils/

RUN bun install --frozen-lockfile

COPY . .

ENV NODE_ENV=production
ENV EMAIL_SERVICE_PORT=3005

CMD ["bun", "services/email-service/src/index.ts"]
