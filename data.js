/* Page map copied from /workspace/tiled/content.md. Hotspots are % of the cropped page image: [x, y, w, h, target, label]. */
window.TILED = (function(){
const NC = 'nc';
const APPS = {
  fp:   { name: 'Fast Pitch 2026', dir: 'fast-pitch-2026', ar: 1349/1012 },
  slim: { name: 'Fast Pitch 2026 (Slimmed Down)', dir: 'fast-pitch-2026-slim', ar: 1349/1012 },
  hp:   { name: 'HomeProtect', dir: 'homeprotect', ar: 1349/1012 },
  hub:  { name: 'Smart Hub Simulator (Pro 2)', dir: 'smart-hub-simulator-pro2', ar: 1349/1012 },
  recruit: { name: 'Fast Recruit 2027', dir: 'fast-recruit-2027', ar: 1784/1012 }
};
// bottom-bar pieces on tablet microapps
const MENU = (t) => [0, 93, 7.3, 7, t, 'Menu'];
const LOGO_HOME = (app) => [10, 93, 16, 7, app + '/home', 'vivint (Home)'];
const BACK = [7.4, 93, 5.5, 7, 'back', 'Back'];

const P = {};
function pg(app, id, img, hs, opt){ P[app + '/' + id] = Object.assign({ app, img: 'p/' + APPS[app].dir + '/' + img + '.webp', hs: hs || [] }, opt || {}); }

/* ---------------- Fast Pitch 2026 ---------------- */
pg('fp','home','01-home', [
  [0,0,40.3,40.5,'fp/odcp3','Outdoor Camera Pro (Gen 3) with Spotlight Pro'],
  [40.3,0,19.7,40.5,'fp/indoor','Indoor Camera Pro'],
  [60,0,40,40.5,'fp/doorbell','Doorbell Camera Pro 2'],
  [0,40.5,24.3,27.5,'fp/hub','Smart Hub Pro 2'],
  [24.3,40.5,16,27.5,'fp/chime','Chime Extender'],
  [40.3,40.5,19.7,52.5,'fp/app','phone app'],
  [60,40.5,20,21.5,'fp/lock','Smart Lock'],
  [80,40.5,20,21.5,'fp/plug','Lamp Module'],
  [60,62,20,19.5,'fp/myq','MyQ Garage'],
  [80,62,20,19.5,'fp/thermostat','Smart Thermostat'],
  [0,68,6.8,13,'fp/fob','Fob'],[6.8,68,6.2,13,'fp/motion','Motion'],[13,68,6.8,13,'fp/keypad','Keypad'],
  [19.8,68,6.7,13,'fp/glass','Glass'],[26.5,68,6.8,13,'fp/door','Door'],[33.3,68,7,13,'fp/window','Window'],
  [0,81,10,12,'fp/water','Water'],[10,81,10,12,'fp/fire','Fire'],[20,81,10,12,'fp/smokeco','Fire/CO'],[30,81,10.3,12,'fp/pendant','Medical'],
  [60,81.5,8,11.5,'fp/buyouts','Buyout'],[68,81.5,8,11.5,'fp/installation','Installation'],[76,81.5,8,11.5,'fp/playback','Playback'],
  [84,81.5,8,11.5,'fp/protection','Protection'],[92,81.5,8,11.5,'fp/monitoring','Monitoring'],
  MENU('fp/menu'), LOGO_HOME('fp'),
  [54,93,12.5,7,'hp/home','HomeProtect'],
  [67.5,93,5.5,7,'fp/door-view','At the Door'],[74.5,93,5.5,7,'fp/sign','Vivint Sign'],[81.5,93,5.5,7,'fp/videos','Videos']
]);
pg('fp','menu','02-menu-overlay', [
  [27,4,11,6,'fp/whatsnew',"What's New"],
  [2,14,20,6.5,'fp/verify','Verify a Rep'],[2,22,20,6.5,'fp/military','Military'],[2,30,20,6.5,'fp/playback','Playback'],
  [2,38,20,6.5,'slim/compatibility','Compatibility'],[2,46,20,6.5,'fp/buyouts','Buyouts'],[2,53.5,20,6.5,'slim/social','Social'],
  [2,61,20,6.5,'slim/psa','PSA'],[2,68.5,20,6.5,'slim/moves','Moves'],[2,76.5,20,6.5,'fp/protection','Protection'],[2,84.5,20,7,'fp/monitoring','Monitoring'],
  [23,14,19,6.5,'slim/about','About'],[23,22,19,6.5,'fp/packages','Packages'],[23,30,19,6.5,'slim/comparisons','Comparisons'],
  [23,38,19,6.5,'slim/reviews','Reviews'],[23,46,19,6.5,'slim/awards','Awards'],[23,53.5,19,6.5,'fp/videos','Videos'],
  [23,61,19,6.5,'fp/sign','Vivint Sign'],[23,68.5,19,6.5,'slim/ai','AI Technologies'],[23,76.5,19,6.5,NC,'PreView'],[23,84.5,19,7,NC,'BirdsEye'],
  [0,93.5,14.5,6.5,'back','X'],[23,93.5,9,6.5,NC,'Feedback'],[32.5,93.5,10,6.5,NC,'Privacy Policy']
], { overlay: true });

/* ---------------- Fast Pitch 2026 Slimmed Down ---------------- */
pg('slim','home','01-home', [
  [0,0,40.3,39,'slim/hub','Smart Hub'],
  [60,0,40,39,'slim/doorbell','Doorbell Camera Pro II'],
  [0,39,13.5,29,'slim/motion','Motion'],[13.5,39,13.5,29,'slim/door','Door'],[27,39,13.3,29,'slim/window','Window'],
  [0,68,40.3,25,'slim/other','Other Equipment'],
  [40.3,39,19.7,54,'slim/app','phone app'],
  [60,39,40,41,'slim/thermostat','Smart Thermostat'],
  [60,80,10,13,'slim/installation','Installation'],[70,80,10,13,'slim/terms','Terms'],[80,80,10,13,'slim/playback','Playback'],[90,80,10,13,'slim/protection','Protection'],
  MENU('slim/menu'), LOGO_HOME('slim'),
  [80.5,93,5.5,7,'slim/door-view','At the Door'],[86.8,93,5.5,7,'slim/sign','Vivint Sign'],[93.5,93,6.5,7,NC,'vid_home_1080']
]);
// Slim menu overlay was not screenshotted
P['slim/menu'] = { app: 'slim', nc: true, hs: [
  [2,14,20,6.5,'slim/about','About'],[2,22,20,6.5,'slim/playback','Playback'],[2,30,20,6.5,'slim/compatibility','Compatibility'],
  [2,38,20,6.5,'slim/social','Social'],[2,46,20,6.5,'slim/psa','PSA'],[2,53.5,20,6.5,'slim/moves','Moves'],[2,61,20,6.5,'slim/promotions','Promotions'],
  [2,68.5,20,6.5,'slim/protection','Protection'],[2,76.5,20,6.5,'slim/terms','Terms'],
  [23,14,19,6.5,'slim/comparisons','Comparisons'],[23,22,19,6.5,'slim/reviews','Reviews'],[23,30,19,6.5,'slim/awards','Awards'],
  [23,38,19,6.5,'slim/videos','Videos'],[23,46,19,6.5,'slim/sign','Vivint Sign'],[23,53.5,19,6.5,'slim/ai','AI Technologies'],
  [23,61,19,6.5,NC,'PreView'],[23,68.5,19,6.5,NC,'BirdsEye'],[0,93.5,14.5,6.5,'back','X'],[32.5,93.5,10,6.5,NC,'Privacy Policy']
], overlay: true };

/* ---------------- HomeProtect ---------------- */
pg('hp','home','01-home', [
  [0,0,33.3,49.5,'hp/securityhub','Security Hub'],
  [33.3,0,33.4,49.5,'hp/app','phone app'],
  [66.7,0,33.3,49.5,'hp/doorbell','Doorbell Camera Pro (Gen 2)'],
  [0,49.5,33.3,43.5,'hp/lock','Smart Lock'],
  [33.3,49.5,8.5,20,'hp/motion','Motion'],[41.8,49.5,8.3,20,'hp/keypad','Keypad'],[50.1,49.5,8.3,20,'hp/window','Door/Window'],[58.4,49.5,8.3,20,'hp/chime','Chime Extender'],
  [33.3,69.5,16.7,12.5,'hp/packages','Package Overview'],[50,69.5,16.7,12.5,'hp/comparisons','Competitive Overview'],
  [33.3,82,8.4,11,'hp/buyouts','Buyout'],[41.7,82,8.3,11,'hp/installation','Installation'],[50,82,8.3,11,'hp/playback','Playback'],[58.3,82,8.4,11,'hp/protection','Protection'],
  [66.7,49.5,33.3,43.5,'hp/thermostat','Smart Thermostat'],
  MENU('hp/menu'), LOGO_HOME('hp'),
  [80.5,93,5.5,7,'hp/door-view','At the Door'],[86.8,93,5.5,7,'hp/sign','Vivint Sign'],[93.5,93,6.5,7,'hp/video','Vid_homeprotect']
]);
pg('hp','menu','02-menu-overlay', [
  [2,14,20,6.5,'fp/verify','Verify a Rep'],[2,22,20,6.5,'fp/military','Military'],[2,30,20,6.5,'hp/playback','Playback'],
  [2,38,20,6.5,'slim/compatibility','Compatibility'],[2,46,20,6.5,'hp/buyouts','Buyouts'],[2,53.5,20,6.5,'slim/social','Social'],
  [2,61,20,6.5,'slim/psa','PSA'],[2,68.5,20,6.5,'slim/moves','Moves'],[2,76.5,20,6.5,'slim/promotions','Promotions'],[2,84.5,20,7,'hp/protection','Protection'],
  [23,14,19,6.5,'slim/about','About'],[23,22,19,6.5,'hp/packages','Packages'],[23,30,19,6.5,'hp/comparisons','Comparisons'],
  [23,38,19,6.5,'slim/reviews','Reviews'],[23,46,19,6.5,'slim/awards','Awards'],[23,53.5,19,6.5,'slim/videos','Videos'],
  [23,61,19,6.5,'hp/sign','Vivint Sign'],[23,68.5,19,6.5,'slim/ai','AI Technologies'],[23,76.5,19,6.5,NC,'PreView'],[23,84.5,19,7,NC,'BirdsEye'],
  [0,93.5,14.5,6.5,'back','X'],[32.5,93.5,10,6.5,NC,'Privacy Policy']
], { overlay: true });

/* sub-pages: default bottom bar = menu, back, vivint logo */
const SUBBAR = (app) => [MENU(app + '/menu'), BACK, [12.5, 93, 16, 7, app + '/home', 'vivint (Home)']];
const sub = (app, id, img, extra) => pg(app, id, img, SUBBAR(app).concat(extra || []));

// Fast Pitch 2026 pages
sub('fp','app','03-app');
sub('fp','playback','04-playback');
sub('fp','buyouts','05-buyouts');
sub('fp','installation','06-installation');
sub('fp','door-view','07-at-the-door');
sub('fp','doorbell','08-doorbell-camera');
sub('fp','sign','09-vivint-sign');
sub('fp','thermostat','10-thermostat');
sub('fp','protection','11-protection-plan', [[75,5,25,88,NC,'Prefer more protection?']]);
sub('fp','odcp3','12-odcp3-deter-spotlight');
sub('fp','monitoring','13-monitoring');
sub('fp','indoor','14-indoor-camera-gallery');
sub('fp','myq','15-myq');
sub('fp','videos','16-videos');
sub('fp','lock','17-smart-lock');
sub('fp','fob','18-key-fob');
sub('fp','motion','19-motion-detector');
sub('fp','keypad','20-keypad');
sub('fp','glass','21-glass-break');
sub('fp','plug','22-smart-plug');
sub('fp','water','23-water-sensor');
sub('fp','fire','24-fire-fighter');
sub('fp','smokeco','25-smoke-co');
sub('fp','pendant','26-medical-pendant');
sub('fp','door','27-door-sensor');
sub('fp','window','28-window-sensor');
sub('fp','hub','29-smart-hub-pro-2');
sub('fp','chime','30-chime-extender');
sub('fp','verify','31-verify-a-rep', [[0,55,30,15,NC,'Check Now']]);
sub('fp','military','32-military');
sub('fp','packages','33-packages', [[88,93,12,7,NC,'$ Pricing Options']]);
sub('fp','whatsnew','34-whats-new');

// Slim pages
sub('slim','app','02-app');
sub('slim','playback','03-playback');
sub('slim','terms','04-terms');
sub('slim','installation','05-installation');
sub('slim','door-view','06-at-the-door');
sub('slim','doorbell','07-doorbell-cam');
sub('slim','sign','08-vivint-sign');
sub('slim','protection','09-protection-plan', [[75,5,25,88,NC,'Prefer more protection?']]);
sub('slim','thermostat','10-thermostat');
sub('slim','door','11-door-sensor');
sub('slim','window','12-window-sensor');
sub('slim','other','13-other-equipment', [[83,9,14,7,NC,'$ Pricing']]);
sub('slim','motion','14-motion-detector');
sub('slim','hub','15-smart-hub');
sub('slim','about','16-about-vivint');
sub('slim','comparisons','17-comparisons');
sub('slim','reviews','18-reviews');
sub('slim','compatibility','19-compatibility');
sub('slim','awards','20-awards');
sub('slim','social','21-social');
sub('slim','videos','22-videos');
sub('slim','psa','23-psa', [[50,4,25,6,NC,'PROMOTIONAL CREDIT ADDENDUM']]);
sub('slim','moves','24-moves');
sub('slim','ai','25-ai-technologies');
sub('slim','promotions','26-promotions');

// HomeProtect pages
sub('hp','securityhub','03-security-hub');
pg('hp','video','04-video-overlay-vid-homeprotect', [[94,0,6,8,'back','X']], { overlay: true });
sub('hp','playback','05-playback');
sub('hp','app','06-app');
sub('hp','buyouts','07-buyouts');
sub('hp','installation','08-installation');
sub('hp','door-view','09-at-the-door');
sub('hp','doorbell','10-doorbell-cam');
sub('hp','sign','11-vivint-sign');
sub('hp','protection','12-protection-plan', [[75,5,25,88,NC,'Prefer more protection?']]);
sub('hp','thermostat','13-thermostat');
sub('hp','lock','14-smart-lock');
sub('hp','motion','15-motion-detector');
sub('hp','keypad','16-keypad');
sub('hp','window','17-window-sensor');
sub('hp','chime','18-chime-extender');
sub('hp','packages','19-packages', [[88,93,12,7,NC,'$ Pricing Options']]);
sub('hp','comparisons','20-comparisons');

/* ---------------- Smart Hub Simulator (Pro 2) ---------------- */
const HUBBAR = [MENU(NC), [12.5, 93, 16, 7, 'hub/home', 'vivint (Home)']];
const HUBTABS = (self) => [
  [24,58,11,6, self==='home' ? 'hub/home' : 'hub/home','Home'],
  [35,58,10.5,6,'hub/cameras','Cameras'],
  [45.5,58,9.5,6,'hub/thermostat','Thermostat'],
  [55,58,8.5,6,NC,'Lights'],
  [63.5,58,7,6,NC,'Settings']
];
pg('hub','home','01-home', HUBBAR.concat([
  [20,18,29.5,39.5,'hub/arm','Disarmed panel'],
  [24,21.5,5.5,4,'hub/sos','SOS'],
  [50,18,14,19.5,NC,'Front door'],[50,37.5,14,20,NC,'Side door'],
  [64.5,18,14.5,19.5,'hub/cam-doorbell','Doorbell'],[64.5,37.5,14.5,20,'hub/cam-front','Front yard'],
  [77,18,3.5,5,'hub/settings','gear'],
  [24,58,11,6,'hub/home','Home'],[35,58,10.5,6,'hub/cameras','Cameras'],[45.5,58,9.5,6,'hub/thermostat','Thermostat'],[55,58,8.5,6,NC,'Lights'],[63.5,58,7,6,NC,'Settings']
]));
pg('hub','cameras','02-cameras', HUBBAR.concat([
  [24,58,11,6,'hub/home','Home'],[35,58,10.5,6,'hub/cameras','Cameras'],[45.5,58,9.5,6,'hub/thermostat','Thermostat'],[55,58,8.5,6,NC,'Lights'],[63.5,58,7,6,NC,'Settings']
]));
pg('hub','thermostat','03-thermostat', HUBBAR.concat([
  [24,58,11,6,'hub/home','Home'],[35,58,10.5,6,'hub/cameras','Cameras'],[45.5,58,9.5,6,'hub/thermostat','Thermostat'],[55,58,8.5,6,NC,'Lights'],[63.5,58,7,6,NC,'Settings']
]));
pg('hub','arm','04-disarmed-arm-options', HUBBAR.concat([[20,27,29,8,'hub/home','Disarmed']]));
pg('hub','sos','05-sos', HUBBAR.concat([[20,19,7,5,'hub/home','Back']]));
pg('hub','cam-doorbell','06-cam-doorbell', HUBBAR.slice());
pg('hub','cam-front','07-cam-front', HUBBAR.slice());
pg('hub','settings','08-home-settings', HUBBAR.concat([[70,18,3,4,'hub/home','X']]));

P[NC] = { nc: true, hs: [] };

const PORTAL = [
  ["Smart Home Pros BETA", ["Search or ask", "notifications 24"]],
  ["Announcements", ["Upgrade Discount", "Drug Screening Process", "Pulse Release", "Quarterly Required Training", "The Drop", "Fast Start: DTH", "Fast Start: GM", "Paddock", "Constructors: Race 2/3/4", "Drug Screening Process", "Upgrade Discount (ended)", "Pulse Release (ended)", "Quarterly Required Training (ended)"]],
  ["Apps", ["Sell — Fast Pitch — Win the door. Build the package.", "Recruit — Fast Recruit — Show them the opportunity.", "Track — Pulse (pulse.vivint.com) — Your numbers, your team, the leaderboard.", "Train — Conveyour (Video library) — Every training video, any time."]],
  ["Door counter", ["0 / 60 Doors", "0 / 4 Installs", "0 / 2 Upgrades", "Answered 0", "Pitched 0", "In home 0", "Knock"]],
  ["Calendar", ["December 2026", "S M T W T F S", "1–31", "Race 2 · Q3 Tomorrow – Dec 20", "Race 2 · Q4 Tue · Dec 29 – Jan 3"]],
  ["Who to call", ["Rep support, 1Stop then 1, 3, 1", "In a home, Account Creation then 1, 1, 3", "Post sale, SOS then 1, 2", "More contacts"]],
  ["Resources", ["Apps", "Docs", "Compliance", "Safety", "HR"]],
  ["Feedback", ["Tell us what to fix"]],
  ["App settings", ["Edit home screen", "Drag to move · pull a corner to resize", "Reset", "Done"]]
];
return { APPS, P, NC, PORTAL };
})();
