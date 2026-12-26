/* Shared photo collection: one copy of every distinct photo supplied with the site. */
(() => {
  const photos = [
  {"path":"images/mn-programs/home.jpg","alt":"Illustration inspired by Minneapolis and Stone Arch Bridge at sunrise"},
  {"path":"images/mn-programs/housing.jpg","alt":"Illustrative Minnesota bungalow and accessible porch"},
  {"path":"images/mn-programs/senior.jpg","alt":"Illustration of older adults on an accessible Minnesota lakeside walking trail"},
  {"path":"images/mn-programs/benefits.jpg","alt":"Illustration inspired by the Minnesota State Capitol in Saint Paul"},
  {"path":"images/mn-programs/meetings.jpg","alt":"Illustrative Minnesota community conversation room"},
  {"path":"images/mn-programs/activities.jpg","alt":"Illustration inspired by Minnehaha Falls"},
  {"path":"images/mn-programs/employment.jpg","alt":"Illustrative Minnesota vocational training workshop"},
  {"path":"images/mn-programs/next.jpg","alt":"Illustration inspired by Twin Cities public transit"},
  {"path":"images/mn-programs/food.jpg","alt":"Illustrative Minnesota food shelf and fresh produce"},
  {"path":"images/mn-programs/arts.jpg","alt":"Illustrative Minnesota community pottery studio"},
  {"path":"images/mn-programs/family.jpg","alt":"Illustration inspired by Como Park Conservatory"},
  {
    "path": "images/mn-scenes/allianz-field.webp",
    "alt": "Allianz Field at dusk"
  },
  {
    "path": "images/mn-scenes/aurora-north-shore.webp",
    "alt": "Northern lights on the North Shore"
  },
  {
    "path": "images/mn-scenes/bridge-sunset.webp",
    "alt": "Minneapolis bridge and skyline at sunset"
  },
  {
    "path": "images/mn-scenes/downtown-gold.webp",
    "alt": "Downtown skyline in golden light"
  },
  {
    "path": "images/mn-scenes/downtown-walkway-night.webp",
    "alt": "Lit downtown walkway at night"
  },
  {
    "path": "images/mn-scenes/first-bank-view.webp",
    "alt": "Downtown buildings after sunset"
  },
  {
    "path": "images/mn-scenes/forest-stairs.webp",
    "alt": "Wooden stairs through a forest"
  },
  {
    "path": "images/mn-scenes/gooseberry-falls.webp",
    "alt": "Gooseberry Falls"
  },
  {
    "path": "images/mn-scenes/lakeside-campus.webp",
    "alt": "Lakeside campus"
  },
  {
    "path": "images/mn-scenes/lift-bridge.webp",
    "alt": "Historic lift bridge"
  },
  {
    "path": "images/mn-scenes/misty-lake-sunrise.webp",
    "alt": "Misty lake at sunrise"
  },
  {
    "path": "images/mn-scenes/morning-lake.webp",
    "alt": "Quiet Minnesota lake in morning light"
  },
  {
    "path": "images/mn-scenes/night-river-skyline.webp",
    "alt": "Minneapolis river skyline at night"
  },
  {
    "path": "images/mn-scenes/north-shore-sunset.webp",
    "alt": "North Shore sunset"
  },
  {
    "path": "images/mn-scenes/northwoods-lake.webp",
    "alt": "Northwoods lake"
  },
  {
    "path": "images/mn-scenes/river-valley-autumn.webp",
    "alt": "River valley in autumn"
  },
  {
    "path": "images/mn-scenes/saint-paul-river.webp",
    "alt": "Saint Paul riverfront"
  },
  {
    "path": "images/mn-scenes/split-rock-lighthouse.webp",
    "alt": "Split Rock Lighthouse"
  },
  {
    "path": "images/mn-scenes/state-fair-night.webp",
    "alt": "Minnesota State Fair at night"
  },
  {
    "path": "images/mn-scenes/stone-arch-night.webp",
    "alt": "Stone Arch Bridge and skyline at night"
  },
  {
    "path": "images/AdobeStock_203801600-scaled.jpeg",
    "alt": "Original site photograph"
  },
  {
    "path": "images/Bentleyville-1-1024x644.jpg",
    "alt": "Bentleyville light display"
  },
  {
    "path": "images/capitol.jpg",
    "alt": "Minnesota State Capitol"
  },
  {
    "path": "images/downtown.jpg",
    "alt": "Downtown Minneapolis"
  },
  {
    "path": "images/duluth-large.jpg",
    "alt": "Duluth panorama"
  },
  {
    "path": "images/duluth.jpg",
    "alt": "Duluth waterfront"
  },
  {
    "path": "images/istockphoto-1152326409-612x612.jpg",
    "alt": "Original site photograph"
  },
  {
    "path": "images/istockphoto-905564030-170667a.jpg",
    "alt": "Minnesota State Capitol and Saint Paul"
  },
  {
    "path": "images/istockphoto-974251702-612x612.jpg",
    "alt": "Original site photograph"
  },
  {
    "path": "images/lighthouse.jpg",
    "alt": "Lake Superior lighthouse"
  },
  {
    "path": "images/minneapolis-downtown-skyline-in-minnesota-usa-free-photo.jpg",
    "alt": "Minneapolis downtown skyline"
  },
  {
    "path": "images/Minneapolis-Sunset.jpg",
    "alt": "Minneapolis at sunset"
  },
  {
    "path": "images/minneapolis.jpg",
    "alt": "Minneapolis riverfront"
  },
  {
    "path": "images/minnehaha.jpg",
    "alt": "Minnehaha Falls"
  },
  {
    "path": "images/minnesota-lake-itasca-state-park-full-view-of-the-source.jpg",
    "alt": "Lake Itasca State Park"
  },
  {
    "path": "images/MS-Mississippi-Vicksburg-justin-wilkens-q0RSrmISBV4-unsplash-1-2048x1151.jpg",
    "alt": "Mississippi River"
  },
  {
    "path": "images/qPiLGVEg.jpeg",
    "alt": "Original site photograph"
  },
  {
    "path": "images/statefair.jpg",
    "alt": "Minnesota State Fair"
  }
];
  const dialog = document.createElement('dialog');
  dialog.className = 'hub-photo-dialog';
  dialog.setAttribute('aria-labelledby','hub-photo-heading');
  dialog.innerHTML = '<div class="hub-photo-header"><div><h2 id="hub-photo-heading">Minnesota image gallery</h2><p>Original Minnesota-inspired illustrations and representative scenery. These images do not show specific providers, clients or meeting locations.</p></div><button type="button" class="hub-photo-close" aria-label="Close photo gallery">Close ×</button></div><div class="hub-photo-grid"></div>';
  document.body.append(dialog);
  const gallery = dialog.querySelector('.hub-photo-grid');
  const close = dialog.querySelector('.hub-photo-close');
  let initialized = false, opener;
  function open(event) {
    opener = event.currentTarget;
    if (!initialized) {
      const fragment = document.createDocumentFragment();
      for (const photo of photos) {
        const img = document.createElement('img');
        img.src = photo.path;
        img.alt = photo.alt;
        img.loading = 'lazy';
        img.decoding = 'async';
        fragment.append(img);
      }
      gallery.append(fragment);
      initialized = true;
    }
    dialog.showModal();
    close.focus();
  }
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    if (opener?.getClientRects().length) opener.focus();
    else document.querySelector('.rail-toggle')?.focus();
  });
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'hub-gallery-button';
  button.textContent = 'View image gallery';
  button.setAttribute('aria-haspopup','dialog');
  button.addEventListener('click',open);
  const rail = document.querySelector('.section-rail #rail-body');
  if (rail) {
    let actions = rail.querySelector('.rail-actions');
    if (!actions) { actions = document.createElement('div'); actions.className='rail-actions'; rail.append(actions); }
    actions.prepend(button);
  } else {
    const host = document.querySelector('.combined-portal .switcher') || document.querySelector('.directory-jump') || document.querySelector('.portal-bar-inner');
    host?.append(button);
  }
})();
