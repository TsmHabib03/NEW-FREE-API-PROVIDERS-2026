export default {
  fetch(request) {
    const destination=new URL(request.url);
    destination.hostname='api-hub-2026.tsmhabib03.workers.dev';
    destination.protocol='https:';
    return new Response(null,{status:request.method==='GET'||request.method==='HEAD'?301:308,headers:{Location:destination.href,'Cache-Control':'public, max-age=3600'}});
  }
};
