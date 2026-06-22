/* File diviso in script piu' piccoli per mantenere ordinate le chiamate al backend.

   I collegamenti sono ora separati cosi':
   - articoli.js      -> GET /api/articoli e GET /api/articoli/:id
   - trending.js      -> GET /api/articoli/trending
   - destinazioni.js  -> GET /api/articoli?tag=...
   - commenti.js      -> GET /api/commenti e POST /api/commenti
   - status.js        -> GET /api/status

   Ogni pagina HTML puo' collegare solo i file JavaScript che le servono.
*/
