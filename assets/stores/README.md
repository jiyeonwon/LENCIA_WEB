# Store assets and data

The original user-provided `Unknown-13.png` is stored as `reference-list.png`.
CSS exposes only the three store-photo rectangles (330 × 155) as reference sprites;
no reference UI, text, header, or banner is rendered as an image. Replace with actual
store photography via each record's `image` field when available.

`config.stores` is shared by `#/stores` and `#/stores/map/:id`:

```js
{
  id: 'unique-slug',
  name: '지점명', region: '서울', type: '플래그십',
  address: '실제 주소', hours: '실제 영업시간', phone: '실제 전화번호',
  lat: 37.5, lng: 127.0, // replace with verified entrance coordinates
  image: 'assets/stores/actual-store.jpg',
  reservationUrl: 'https://actual-booking-service.example/store',
  preview: false,
}
```

Reference-only photography uses `referencePhoto: 'seongsu' | 'hongdae' | 'seomyeon'`
and `preview: true`. Preview records show the explicit preview notice and do not
expose clickable phone links or submit a reservation. The three supplied reference records are enabled as clearly marked previews; coordinates are approximate and must be verified before production use. The displayed count always reflects filtered records.

Reservations preserve the existing product/power draft in sessionStorage, add the
selected store, then navigate to a configured HTTPS booking service. Without a
booking URL, only a local draft is saved; the UI states that no booking was submitted.

The map uses local Leaflet 1.9.4 (license in assets/vendor/leaflet/LICENSE). Only
visible OSM tiles are requested by the browser; attribution is visible, default HTTP
caching and Referer are retained. There is no prefetch or offline tile cache.
Map provider URL/attribution are configurable in `config.storeMap`.
Geolocation is requested only after pressing “내 주변 매장”, never stored or sent
to a booking service. Denial, no match, tile failure and library failure are handled.
