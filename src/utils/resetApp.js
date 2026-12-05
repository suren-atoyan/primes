// Looks strange? Reset app by redirecting to "/"? 🤦
// Fortunately or unfortunately our application has no backend side
// and doesn't use cloud storages to keep or share states.
// That's why for being able to share something between users we are
// using the URL. When you are pressing the button "Save" or "Share"
// we are adding the hashed state of your app into the URL. So, that means
// by removing everything after "/" we appear in the default state of our app.
// "/" here means the base path the app is served from (PUBLIC_URL), which is
// not the domain root when the app is hosted under a sub-path.

const resetApp = _ => (window.location.href = `${process.env.PUBLIC_URL}/`);

export default resetApp;
