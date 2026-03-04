import { createClient } from "@libsql/client";

const db = createClient({
  url: "file:./payload.db",
});

async function execute(sql: string) {
  await db.execute(sql);
}

async function tableExists(name: string) {
  const result = await db.execute({
    args: [name],
    sql: "select name from sqlite_master where type = 'table' and name = ?",
  });

  return result.rows.length > 0;
}

async function ensureVersionTables() {
  await execute(`
    CREATE TABLE IF NOT EXISTS "_pages_v" (
      "id" integer PRIMARY KEY NOT NULL,
      "parent_id" integer,
      "version_title" text,
      "version_slug" text,
      "version_path" text,
      "version_navigation_group" text,
      "version_navigation_label" text,
      "version_navigation_order" numeric DEFAULT 0,
      "version_updated_at" text,
      "version_created_at" text,
      "version__status" text DEFAULT 'draft',
      "created_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
      "updated_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
      "latest" integer,
      "autosave" integer,
      FOREIGN KEY ("parent_id") REFERENCES "pages"("id") ON UPDATE no action ON DELETE set null
    )
  `);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_autosave_idx" ON "_pages_v" ("autosave")`);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_created_at_idx" ON "_pages_v" ("created_at")`);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_latest_idx" ON "_pages_v" ("latest")`);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_parent_idx" ON "_pages_v" ("parent_id")`);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_updated_at_idx" ON "_pages_v" ("updated_at")`);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_version_version__status_idx" ON "_pages_v" ("version__status")`);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_version_version_created_at_idx" ON "_pages_v" ("version_created_at")`);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_version_version_path_idx" ON "_pages_v" ("version_path")`);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_version_version_slug_idx" ON "_pages_v" ("version_slug")`);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_version_version_updated_at_idx" ON "_pages_v" ("version_updated_at")`);

  await execute(`
    CREATE TABLE IF NOT EXISTS "_pages_v_blocks_hero" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "_path" text NOT NULL,
      "id" integer PRIMARY KEY NOT NULL,
      "title" text,
      "intro" text,
      "is_dark" integer DEFAULT true,
      "aside_heading" text DEFAULT 'Get started',
      "_uuid" text,
      "block_name" text,
      FOREIGN KEY ("_parent_id") REFERENCES "_pages_v"("id") ON UPDATE no action ON DELETE cascade
    )
  `);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_blocks_hero_order_idx" ON "_pages_v_blocks_hero" ("_order")`);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_blocks_hero_parent_id_idx" ON "_pages_v_blocks_hero" ("_parent_id")`);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_blocks_hero_path_idx" ON "_pages_v_blocks_hero" ("_path")`);

  await execute(`
    CREATE TABLE IF NOT EXISTS "_pages_v_blocks_hero_aside_links" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "id" integer PRIMARY KEY NOT NULL,
      "label" text,
      "url" text,
      "_uuid" text,
      FOREIGN KEY ("_parent_id") REFERENCES "_pages_v_blocks_hero"("id") ON UPDATE no action ON DELETE cascade
    )
  `);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_blocks_hero_aside_links_order_idx" ON "_pages_v_blocks_hero_aside_links" ("_order")`);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_blocks_hero_aside_links_parent_id_idx" ON "_pages_v_blocks_hero_aside_links" ("_parent_id")`);

  await execute(`
    CREATE TABLE IF NOT EXISTS "_pages_v_blocks_text_section" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "_path" text NOT NULL,
      "id" integer PRIMARY KEY NOT NULL,
      "heading" text,
      "body" text,
      "variant" text DEFAULT 'default',
      "_uuid" text,
      "block_name" text,
      FOREIGN KEY ("_parent_id") REFERENCES "_pages_v"("id") ON UPDATE no action ON DELETE cascade
    )
  `);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_blocks_text_section_order_idx" ON "_pages_v_blocks_text_section" ("_order")`);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_blocks_text_section_parent_id_idx" ON "_pages_v_blocks_text_section" ("_parent_id")`);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_blocks_text_section_path_idx" ON "_pages_v_blocks_text_section" ("_path")`);

  await execute(`
    CREATE TABLE IF NOT EXISTS "_pages_v_blocks_feature_list" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "_path" text NOT NULL,
      "id" integer PRIMARY KEY NOT NULL,
      "heading" text,
      "video_url" text,
      "_uuid" text,
      "block_name" text,
      FOREIGN KEY ("_parent_id") REFERENCES "_pages_v"("id") ON UPDATE no action ON DELETE cascade
    )
  `);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_blocks_feature_list_order_idx" ON "_pages_v_blocks_feature_list" ("_order")`);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_blocks_feature_list_parent_id_idx" ON "_pages_v_blocks_feature_list" ("_parent_id")`);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_blocks_feature_list_path_idx" ON "_pages_v_blocks_feature_list" ("_path")`);

  await execute(`
    CREATE TABLE IF NOT EXISTS "_pages_v_blocks_feature_list_items" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "id" integer PRIMARY KEY NOT NULL,
      "title" text,
      "body" text,
      "_uuid" text,
      FOREIGN KEY ("_parent_id") REFERENCES "_pages_v_blocks_feature_list"("id") ON UPDATE no action ON DELETE cascade
    )
  `);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_blocks_feature_list_items_order_idx" ON "_pages_v_blocks_feature_list_items" ("_order")`);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_blocks_feature_list_items_parent_id_idx" ON "_pages_v_blocks_feature_list_items" ("_parent_id")`);

  await execute(`
    CREATE TABLE IF NOT EXISTS "_pages_v_blocks_feature_list_links" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "id" integer PRIMARY KEY NOT NULL,
      "label" text,
      "url" text,
      "_uuid" text,
      FOREIGN KEY ("_parent_id") REFERENCES "_pages_v_blocks_feature_list"("id") ON UPDATE no action ON DELETE cascade
    )
  `);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_blocks_feature_list_links_order_idx" ON "_pages_v_blocks_feature_list_links" ("_order")`);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_blocks_feature_list_links_parent_id_idx" ON "_pages_v_blocks_feature_list_links" ("_parent_id")`);

  await execute(`
    CREATE TABLE IF NOT EXISTS "_pages_v_blocks_highlight_card" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "_path" text NOT NULL,
      "id" integer PRIMARY KEY NOT NULL,
      "link_url" text,
      "image_id" integer,
      "body" text,
      "_uuid" text,
      "block_name" text,
      FOREIGN KEY ("image_id") REFERENCES "media"("id") ON UPDATE no action ON DELETE set null,
      FOREIGN KEY ("_parent_id") REFERENCES "_pages_v"("id") ON UPDATE no action ON DELETE cascade
    )
  `);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_blocks_highlight_card_image_idx" ON "_pages_v_blocks_highlight_card" ("image_id")`);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_blocks_highlight_card_order_idx" ON "_pages_v_blocks_highlight_card" ("_order")`);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_blocks_highlight_card_parent_id_idx" ON "_pages_v_blocks_highlight_card" ("_parent_id")`);
  await execute(`CREATE INDEX IF NOT EXISTS "_pages_v_blocks_highlight_card_path_idx" ON "_pages_v_blocks_highlight_card" ("_path")`);
}

async function clearVersionTables() {
  const tables = [
    "_pages_v_blocks_hero_aside_links",
    "_pages_v_blocks_hero",
    "_pages_v_blocks_feature_list_items",
    "_pages_v_blocks_feature_list_links",
    "_pages_v_blocks_feature_list",
    "_pages_v_blocks_highlight_card",
    "_pages_v_blocks_text_section",
    "_pages_v",
  ];

  for (const table of tables) {
    if (await tableExists(table)) {
      await execute(`DELETE FROM "${table}"`);
    }
  }
}

async function backfill() {
  await ensureVersionTables();
  await clearVersionTables();

  const pages = await db.execute(
    `select id, title, slug, path, navigation_group, navigation_label, navigation_order, created_at, updated_at, _status from pages order by id`,
  );

  let nextVersionID = 1;
  let nextBlockID = 1;
  let nextChildID = 1;

  for (const page of pages.rows) {
    const versionID = nextVersionID++;

    await db.execute({
      args: [
        versionID,
        page.id,
        page.title,
        page.slug,
        page.path,
        page.navigation_group,
        page.navigation_label,
        page.navigation_order ?? 0,
        page.updated_at,
        page.created_at,
        page._status ?? "published",
        page.created_at,
        page.updated_at,
        1,
        null,
      ],
      sql: `insert into "_pages_v" (
        id, parent_id, version_title, version_slug, version_path,
        version_navigation_group, version_navigation_label, version_navigation_order,
        version_updated_at, version_created_at, version__status,
        created_at, updated_at, latest, autosave
      ) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    });

    const heroBlocks = await db.execute({
      args: [page.id],
      sql: `select * from pages_blocks_hero where _parent_id = ? order by _order asc`,
    });

    for (const block of heroBlocks.rows) {
      const versionBlockID = nextBlockID++;

      await db.execute({
        args: [
          block._order,
          versionID,
          block._path,
          versionBlockID,
          block.title,
          block.intro,
          block.is_dark,
          block.aside_heading,
          block.id,
          block.block_name,
        ],
        sql: `insert into "_pages_v_blocks_hero" (
          _order, _parent_id, _path, id, title, intro, is_dark,
          aside_heading, _uuid, block_name
        ) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      });

      const asideLinks = await db.execute({
        args: [block.id],
        sql: `select * from pages_blocks_hero_aside_links where _parent_id = ? order by _order asc`,
      });

      for (const link of asideLinks.rows) {
        await db.execute({
          args: [
            link._order,
            versionBlockID,
            nextChildID++,
            link.label,
            link.url,
            link.id,
          ],
          sql: `insert into "_pages_v_blocks_hero_aside_links" (
            _order, _parent_id, id, label, url, _uuid
          ) values (?, ?, ?, ?, ?, ?)`,
        });
      }
    }

    const textBlocks = await db.execute({
      args: [page.id],
      sql: `select * from pages_blocks_text_section where _parent_id = ? order by _order asc`,
    });

    for (const block of textBlocks.rows) {
      await db.execute({
        args: [
          block._order,
          versionID,
          block._path,
          nextBlockID++,
          block.heading,
          block.body,
          block.variant,
          block.id,
          block.block_name,
        ],
        sql: `insert into "_pages_v_blocks_text_section" (
          _order, _parent_id, _path, id, heading, body, variant, _uuid, block_name
        ) values (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      });
    }

    const featureBlocks = await db.execute({
      args: [page.id],
      sql: `select * from pages_blocks_feature_list where _parent_id = ? order by _order asc`,
    });

    for (const block of featureBlocks.rows) {
      const versionBlockID = nextBlockID++;

      await db.execute({
        args: [
          block._order,
          versionID,
          block._path,
          versionBlockID,
          block.heading,
          block.video_url,
          block.id,
          block.block_name,
        ],
        sql: `insert into "_pages_v_blocks_feature_list" (
          _order, _parent_id, _path, id, heading, video_url, _uuid, block_name
        ) values (?, ?, ?, ?, ?, ?, ?, ?)`,
      });

      const items = await db.execute({
        args: [block.id],
        sql: `select * from pages_blocks_feature_list_items where _parent_id = ? order by _order asc`,
      });

      for (const item of items.rows) {
        await db.execute({
          args: [
            item._order,
            versionBlockID,
            nextChildID++,
            item.title,
            item.body,
            item.id,
          ],
          sql: `insert into "_pages_v_blocks_feature_list_items" (
            _order, _parent_id, id, title, body, _uuid
          ) values (?, ?, ?, ?, ?, ?)`,
        });
      }

      const links = await db.execute({
        args: [block.id],
        sql: `select * from pages_blocks_feature_list_links where _parent_id = ? order by _order asc`,
      });

      for (const link of links.rows) {
        await db.execute({
          args: [
            link._order,
            versionBlockID,
            nextChildID++,
            link.label,
            link.url,
            link.id,
          ],
          sql: `insert into "_pages_v_blocks_feature_list_links" (
            _order, _parent_id, id, label, url, _uuid
          ) values (?, ?, ?, ?, ?, ?)`,
        });
      }
    }

    const highlightBlocks = await db.execute({
      args: [page.id],
      sql: `select * from pages_blocks_highlight_card where _parent_id = ? order by _order asc`,
    });

    for (const block of highlightBlocks.rows) {
      await db.execute({
        args: [
          block._order,
          versionID,
          block._path,
          nextBlockID++,
          block.link_url,
          block.image_id,
          block.body,
          block.id,
          block.block_name,
        ],
        sql: `insert into "_pages_v_blocks_highlight_card" (
          _order, _parent_id, _path, id, link_url, image_id, body, _uuid, block_name
        ) values (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      });
    }
  }
}

try {
  await backfill();

  const result = await db.execute(
    `select parent_id, version_title, version_path, version__status, latest from "_pages_v" order by version_path asc`,
  );

  console.log(JSON.stringify(result.rows, null, 2));
} finally {
  db.close();
}
