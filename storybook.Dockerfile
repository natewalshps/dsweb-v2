# ─────────────────────────────────────────────────────────────────────────────
# Stage 1 – Builder
#   Builds the Storybook static site using the golden Node image that all
#   other repos in this organisation use (ORxClientPortal-UI, etc.)
# ─────────────────────────────────────────────────────────────────────────────
FROM centraluhg.jfrog.io/glb-docker-uhg-loc/uhg-goldenimages/node:22-latest-dev AS builder

USER root

WORKDIR /app

# Point npm/yarn at the internal Artifactory registry (same as ORxClientPortal-UI)
RUN npm config set registry https://centraluhg.jfrog.io/artifactory/api/npm/clientportal-npm-vir

# Copy all workspace files so that Yarn workspaces resolve correctly
COPY . .

# Install dependencies (immutable lockfile for reproducible builds)
RUN yarn cache clean && yarn install --immutable

# Build the Storybook static output into apps/playground/storybook-static
RUN yarn workspace @optum-mcp/apps-playground build-storybook

# ─────────────────────────────────────────────────────────────────────────────
# Stage 2 – Server
#   Serve the static Storybook build with the same nginx golden image used by
#   NextGen-UI, listening on port 3000.
# ─────────────────────────────────────────────────────────────────────────────
FROM centraluhg.jfrog.io/glb-docker-uhg-loc/uhg-goldenimages/nginx:1.29-latest-dev AS server

USER root

# Copy custom nginx config
COPY storybook.nginx.conf /etc/nginx/conf.d/default.conf

# Copy the compiled Storybook static site from the builder stage
COPY --from=builder /app/apps/playground/storybook-static /usr/share/nginx/html

EXPOSE 3000
STOPSIGNAL SIGTERM

WORKDIR /usr/share/nginx/html

CMD ["nginx", "-g", "daemon off;"]
