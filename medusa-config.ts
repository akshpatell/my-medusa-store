import { loadEnv, defineConfig } from "@medusajs/framework/utils";

loadEnv(process.env.NODE_ENV || "development", process.cwd());

module.exports = defineConfig({
  projectConfig: {
    databaseUrl: process.env.DATABASE_URL,
    http: {
      storeCors: process.env.STORE_CORS!,
      adminCors: process.env.ADMIN_CORS!,
      authCors: process.env.AUTH_CORS!,
      jwtSecret: process.env.JWT_SECRET || "supersecret",
      cookieSecret: process.env.COOKIE_SECRET || "supersecret",
    },
  },
  modules: [
    {
      resolve: "@medusajs/medusa/file",
      options: {
        providers: [
          {
            resolve: "@medusajs/medusa/file-s3",
            id: "s3",
            options: {
              file_url: process.env.S3_FILE_URL,
              access_key_id: process.env.S3_ACCESS_KEY_ID,
              secret_access_key: process.env.S3_SECRET_ACCESS_KEY,
              region: process.env.S3_REGION,
              bucket: process.env.S3_BUCKET,
              endpoint: process.env.S3_ENDPOINT,
              additional_client_config: {
                forcePathStyle: true,
              },
            },
          },
        ],
      },
    },
  ],
  plugins: [
    {
      resolve: "@tsc_tech/medusa-plugin-product-variant-images",
      options: {},
    },
    {
      resolve: "@rokmohar/medusa-plugin-meilisearch",
      options: {
        config: {
          host: process.env.MEILISEARCH_HOST ?? "",
          apiKey: process.env.MEILISEARCH_API_KEY ?? "",
        },
        settings: {
          products: {
            type: "products",
            enabled: true,
            relations: ["categories", "options", "options.values"],

            fields: [
              "id",
              "title",
              "description",
              "handle",
              "variant_sku",
              "thumbnail",
              "categories.*",
              "options.*",
              "options.values.*",
            ],
            indexSettings: {
              searchableAttributes: [
                "title",
                "description",
                "variant_sku",
                "categories.name",
                "options.title",
                "options.values",
              ],
              displayedAttributes: [
                "id",
                "handle",
                "title",
                "description",
                "variant_sku",
                "thumbnail",
                "categories",
                "options",
              ],
              filterableAttributes: [
                "id",
                "handle",
                "categories.name",
                "options.title",
                "options.values",
              ],
            },
            primaryKey: "id",
            transformer: (product) => {
              const categories = Array.isArray(product.categories)
                ? product.categories.map((c) => ({ name: c.name }))
                : [];
              const options = Array.isArray(product.options)
                ? product.options.map((option) => ({
                    title: option.title,
                    values: Array.isArray(option.values)
                      ? option.values.map((v) => v.value)
                      : [],
                  }))
                : [];

              return {
                id: product.id,
                title: product.title ?? "",
                handle: product.handle ?? "",
                description: product.description ?? "",
                thumbnail: product.thumbnail ?? "",
                categories,
                options,
              };
            },
          },
          categories: {
            type: "categories",
            enabled: true,
            fields: [
              "id",
              "name",
              "description",
              "handle",
              "is_active",
              "parent_id",
            ],
            indexSettings: {
              searchableAttributes: ["name", "description"],
              displayedAttributes: [
                "id",
                "name",
                "description",
                "handle",
                "is_active",
                "parent_id",
              ],
              filterableAttributes: ["id", "handle", "is_active", "parent_id"],
            },
            primaryKey: "id",
          },
        },
        i18n: {
          strategy: "field-suffix",
          languages: ["en", "fr", "de"],
          defaultLanguage: "en",
          translatableFields: ["title", "description"],
        },
      },
    },
  ],
});
