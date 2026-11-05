import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { neon } from '@neondatabase/serverless';
import dotenv from 'dotenv';

dotenv.config();

const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_zBh2Gfla9vDp@ep-bold-heart-a13kxcsv-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require';
const sql = neon(DATABASE_URL);

function neonApiPlugin() {
  return {
    name: 'neon-api-plugin',
    configureServer(server: any) {
      server.middlewares.use(async (req: any, res: any, next: any) => {
        const url = new URL(req.url, `http://${req.headers.host}`);

        // Handle JSON helper
        const sendJson = (data: any, status = 200) => {
          res.statusCode = status;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(data));
        };

        const getBody = (): Promise<any> => {
          return new Promise((resolve) => {
            let body = '';
            req.on('data', (chunk: any) => { body += chunk; });
            req.on('end', () => {
              try {
                resolve(body ? JSON.parse(body) : {});
              } catch {
                resolve({});
              }
            });
          });
        };

        // 1. GET /api/guests
        if (req.method === 'GET' && url.pathname === '/api/guests') {
          try {
            const rows = await sql`
              SELECT id, name, salutation, side, guest_group as "group", phone, note, slug, created_at as "createdAt"
              FROM guests
              ORDER BY created_at DESC;
            `;
            return sendJson(rows);
          } catch (err: any) {
            console.error('Error fetching guests:', err);
            return sendJson({ error: err.message }, 500);
          }
        }

        // 2. POST /api/guests (Add or Update)
        if (req.method === 'POST' && url.pathname === '/api/guests') {
          try {
            const b = await getBody();
            await sql`
              INSERT INTO guests (id, name, salutation, side, guest_group, phone, note, slug, created_at)
              VALUES (${b.id}, ${b.name}, ${b.salutation}, ${b.side}, ${b.group || 'Họ hàng'}, ${b.phone || null}, ${b.note || null}, ${b.slug}, ${b.createdAt || Date.now()})
              ON CONFLICT (id) DO UPDATE SET
                name = EXCLUDED.name,
                salutation = EXCLUDED.salutation,
                side = EXCLUDED.side,
                guest_group = EXCLUDED.guest_group,
                phone = EXCLUDED.phone,
                note = EXCLUDED.note,
                slug = EXCLUDED.slug;
            `;
            return sendJson({ success: true, guest: b });
          } catch (err: any) {
            console.error('Error saving guest:', err);
            return sendJson({ error: err.message }, 500);
          }
        }

        // 3. DELETE /api/guests
        if (req.method === 'DELETE' && url.pathname.startsWith('/api/guests/')) {
          try {
            const id = url.pathname.split('/').pop();
            await sql`DELETE FROM guests WHERE id = ${id};`;
            return sendJson({ success: true, id });
          } catch (err: any) {
            console.error('Error deleting guest:', err);
            return sendJson({ error: err.message }, 500);
          }
        }

        // 4. GET /api/wishes
        if (req.method === 'GET' && url.pathname === '/api/wishes') {
          try {
            try {
              await sql`
                DELETE FROM wishes 
                WHERE id IN ('w-1', 'w-2', 'w-3') 
                   OR guest_name IN ('Bác Ba Hùng', 'Quốc Bảo (Bạn Chú Rể)', 'Thanh Thảo & Minh Trí');
              `;
            } catch (e) {}

            const rows = await sql`
              SELECT id, guest_name as "guestName", content, likes, side, created_at as "createdAt"
              FROM wishes
              WHERE id NOT IN ('w-1', 'w-2', 'w-3')
                AND guest_name NOT IN ('Bác Ba Hùng', 'Quốc Bảo (Bạn Chú Rể)', 'Thanh Thảo & Minh Trí')
              ORDER BY created_at DESC;
            `;
            return sendJson(rows);
          } catch (err: any) {
            console.error('Error fetching wishes:', err);
            return sendJson({ error: err.message }, 500);
          }
        }

        // 5. POST /api/wishes
        if (req.method === 'POST' && url.pathname === '/api/wishes') {
          try {
            const b = await getBody();
            if (url.searchParams.get('action') === 'like' || b.action === 'like') {
              await sql`UPDATE wishes SET likes = likes + 1 WHERE id = ${b.id};`;
              return sendJson({ success: true });
            }
            await sql`
              INSERT INTO wishes (id, guest_name, content, likes, side, created_at)
              VALUES (${b.id}, ${b.guestName}, ${b.content}, ${b.likes || 1}, ${b.side || null}, ${b.createdAt || Date.now()})
              ON CONFLICT (id) DO NOTHING;
            `;
            return sendJson({ success: true, wish: b });
          } catch (err: any) {
            console.error('Error saving wish:', err);
            return sendJson({ error: err.message }, 500);
          }
        }

        // 6. POST /api/wishes/like
        if (req.method === 'POST' && url.pathname === '/api/wishes/like') {
          try {
            const b = await getBody();
            await sql`
              UPDATE wishes SET likes = likes + 1 WHERE id = ${b.id};
            `;
            return sendJson({ success: true });
          } catch (err: any) {
            console.error('Error liking wish:', err);
            return sendJson({ error: err.message }, 500);
          }
        }

        next();
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), neonApiPlugin()],
  server: {
    port: 3000,
    host: true,
    watch: {
      ignored: ['**/*.m4a', '**/*.mp3', '**/*.jpg', '**/*.jpeg']
    }
  }
});
