# Deployment Guide: Railway (Backend) + Vercel (Frontend)

Railway hosts the Warner Sound Tracker API and Vercel serves the static dashboard.

## Prerequisites

- Railway account (https://railway.app)
- Vercel account (https://vercel.com)
- GitHub repository (optional, but recommended)

## Backend on Railway

Use the repository root as the service root. Railpack installs
`requirements.txt` and uses the start command in `railpack.json`. The start
script initializes the SQLite schema and then launches Gunicorn. The database
initializer preserves existing rows during normal startup.

Mount a persistent volume and set `DATABASE_PATH` to an absolute file path
on that volume. Set `FLASK_ENV=production`, provide a `SECRET_KEY` through the
service environment, and set `CORS_ORIGINS` to the intended frontend origin
when the frontend is hosted separately. Railway supplies `PORT`.

[Railpack configuration](https://railpack.com/config/file/)

## Frontend on Vercel

Use the repository root and the **Other** framework preset. The checked-in
`vercel.json` builds with `node frontend/vercel-build.js` and serves
`dist/frontend`.

Set `API_BASE_URL` to the deployed backend's versioned API URL, for example
`https://your-backend.example/api/v1`. The build writes that value into the
generated frontend configuration.

[Vercel project configuration](https://vercel.com/docs/project-configuration)

## Testing Deployment

### Backend (Railway)

1. Test health endpoint:
   ```bash
   curl https://your-app.railway.app/api/v1/health
   ```

2. Test sessions endpoint:
   ```bash
   curl https://your-app.railway.app/api/v1/sessions
   ```

### Frontend (Vercel)

1. Open your Vercel URL in browser
2. Check browser console for API connection
3. Test dashboard functionality

## Troubleshooting

### Backend Issues

**Issue**: Database not found
- **Solution**: Run `python3 -m src.database.init_db` in Railway shell

**Issue**: yt-dlp not found
- **Solution**: Verify dependency installation from `requirements.txt`

**Issue**: CORS errors
- **Solution**: Verify `CORS_ORIGINS` includes your Vercel URL

### Frontend Issues

**Issue**: API calls failing
- **Solution**: Verify `API_BASE_URL` is set in Vercel and rebuild the frontend

**Issue**: Blank page
- **Solution**: Check browser console for errors, verify API URL

## Maintenance

### Database Backups

Railway provides persistent volumes. To backup:
1. Download database file from Railway volume
2. Or set up automated backups (Railway Pro)

### Updates

1. Push changes to GitHub
2. Railway and Vercel will auto-deploy
3. Monitor deployment logs for errors

## Cost Estimates

- **Railway**: ~$5-20/month (depending on usage)
- **Vercel**: Free tier available (sufficient for most use cases)

## Security Notes

1. **Secret Key**: Use a strong, random secret key in production
2. **CORS**: Restrict CORS origins to your Vercel URL only
3. **Database**: Railway volumes are persistent but consider backups
4. **API Keys**: Never commit API keys to git

## Next Steps

1. Set up monitoring (Railway provides logs)
2. Configure custom domains (optional)
3. Set up automated backups
4. Add authentication (if needed)

