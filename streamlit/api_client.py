import requests

DEFAULT_BASE = "http://localhost:5000/api"


class ApiClient:
    def __init__(self, base_url=DEFAULT_BASE):
        self.base_url = base_url.rstrip("/")

    def _headers(self, token=None):
        headers = {"Content-Type": "application/json"}
        if token:
            headers["Authorization"] = f"Bearer {token}"
        return headers

    def _request(self, method, path, token=None, **kwargs):
        url = f"{self.base_url}{path}"
        response = requests.request(method, url, headers=self._headers(token), timeout=15, **kwargs)
        if response.status_code >= 400:
            detail = response.json().get("message", response.text) if response.content else response.reason
            raise requests.HTTPError(detail, response=response)
        if response.content:
            return response.json()
        return None

    def health(self):
        return self._request("GET", "/health")

    def login(self, email, password):
        return self._request("POST", "/auth/login", json={"email": email, "password": password})

    def register(self, name, email, password, is_host=False):
        return self._request(
            "POST",
            "/auth/register",
            json={"name": name, "email": email, "password": password, "isHost": is_host},
        )

    def get_listings(self, **params):
        return self._request("GET", "/listings", params={k: v for k, v in params.items() if v})

    def get_listing(self, listing_id):
        return self._request("GET", f"/listings/{listing_id}")

    def create_listing(self, token, payload):
        return self._request("POST", "/listings", token=token, json=payload)

    def get_reviews(self, listing_id):
        return self._request("GET", f"/reviews/listing/{listing_id}")

    def create_review(self, token, listing_id, rating, comment):
        return self._request(
            "POST",
            "/reviews",
            token=token,
            json={"listingId": listing_id, "rating": rating, "comment": comment},
        )

    def create_booking(self, token, listing_id, check_in, check_out, guests):
        return self._request(
            "POST",
            "/bookings",
            token=token,
            json={"listingId": listing_id, "checkIn": check_in, "checkOut": check_out, "guests": guests},
        )

    def get_my_trips(self, token):
        return self._request("GET", "/bookings/my-trips", token=token)

    def cancel_booking(self, token, booking_id):
        return self._request("DELETE", f"/bookings/{booking_id}", token=token)

    def get_host_reservations(self, token):
        return self._request("GET", "/bookings/host-reservations", token=token)

    def get_host_listings(self, token):
        return self._request("GET", "/listings/host/my-listings", token=token)

    def get_owner_analytics(self, token):
        return self._request("GET", "/owner-services/analytics", token=token)

    def get_owner_requests(self, token):
        return self._request("GET", "/owner-services/my-requests", token=token)

    def dispatch_owner_service(self, token, service_type, date, notes=""):
        return self._request(
            "POST",
            "/owner-services/request",
            token=token,
            json={"serviceType": service_type, "date": date, "notes": notes},
        )
