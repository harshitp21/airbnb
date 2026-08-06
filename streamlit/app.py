import datetime as dt

import streamlit as st

from api_client import ApiClient, DEFAULT_BASE

st.set_page_config(
    page_title="Airbnb Clone",
    page_icon="🏠",
    layout="wide",
    initial_sidebar_state="expanded",
)

CATEGORIES = [
    "All",
    "Beachfront",
    "Cabins",
    "Iconic Cities",
    "Amazing Pools",
    "Countryside",
    "Lakefront",
    "Tropical",
    "Design",
    "Trending",
    "Mansions",
]

OWNER_SERVICES = [
    {"title": "On-Demand Private Chef", "price": "$350 / meal", "badge": "Popular"},
    {"title": "Luxury Butler & Concierge", "price": "$280 / day", "badge": "VIP"},
    {"title": "Housekeeping & Turn-Down", "price": "$150 / service", "badge": "Essential"},
    {"title": "Pool & Heated Spa Care", "price": "$90 / visit", "badge": "Maintenance"},
    {"title": "Airport & Yacht Chauffeur", "price": "$200 / trip", "badge": "Transport"},
    {"title": "Private Security Detail", "price": "$450 / shift", "badge": "Security"},
]


def init_state():
    defaults = {
        "token": None,
        "user": None,
        "page": "Explore",
        "selected_listing_id": None,
        "api_base": DEFAULT_BASE,
    }
    for key, value in defaults.items():
        if key not in st.session_state:
            st.session_state[key] = value


def get_api():
    return ApiClient(st.session_state.api_base)


def logout():
    st.session_state.token = None
    st.session_state.user = None
    st.session_state.page = "Explore"
    st.session_state.selected_listing_id = None


def show_error(exc):
    message = str(exc)
    if hasattr(exc, "response") and exc.response is not None:
        try:
            message = exc.response.json().get("message", message)
        except Exception:
            pass
    st.error(message)


def render_sidebar():
    with st.sidebar:
        st.title("🏠 Airbnb Clone")
        st.caption("Streamlit frontend")

        st.session_state.api_base = st.text_input(
            "Backend API URL",
            value=st.session_state.api_base,
            help="Make sure the Node backend is running (npm run server).",
        )

        try:
            health = get_api().health()
            st.success(health.get("message", "Backend connected"))
        except Exception as exc:
            st.error(f"Backend offline: {exc}")

        st.divider()

        if st.session_state.user:
            st.markdown(f"**{st.session_state.user['name']}**")
            st.caption(st.session_state.user["email"])
            if st.session_state.user.get("isHost"):
                st.info("Mansion Host account")
            if st.button("Log out", use_container_width=True):
                logout()
                st.rerun()
        else:
            st.markdown("**Guest access**")
            st.caption("host@airbnb.com / password123")
            st.caption("guest@airbnb.com / password123")

        st.divider()

        pages = ["Explore", "My Trips"]
        if st.session_state.user and st.session_state.user.get("isHost"):
            pages.extend(["Host Dashboard", "Owner Services", "Create Listing"])

        for page in pages:
            if st.button(page, use_container_width=True, type="primary" if st.session_state.page == page else "secondary"):
                st.session_state.page = page
                st.session_state.selected_listing_id = None
                st.rerun()

        if not st.session_state.user:
            if st.button("Log In / Sign Up", use_container_width=True):
                st.session_state.page = "Auth"
                st.rerun()


def render_auth():
    st.header("Log in or create an account")
    tab_login, tab_register = st.tabs(["Log In", "Sign Up"])

    with tab_login:
        with st.form("login_form"):
            email = st.text_input("Email", value="guest@airbnb.com")
            password = st.text_input("Password", type="password", value="password123")
            submitted = st.form_submit_button("Log In", use_container_width=True)
            if submitted:
                try:
                    data = get_api().login(email, password)
                    st.session_state.token = data["token"]
                    st.session_state.user = data["user"]
                    st.session_state.page = "Explore"
                    st.success("Welcome back!")
                    st.rerun()
                except Exception as exc:
                    show_error(exc)

    with tab_register:
        with st.form("register_form"):
            name = st.text_input("Full name")
            email = st.text_input("Email", key="register_email")
            password = st.text_input("Password", type="password", key="register_password")
            is_host = st.checkbox("Register as mansion host")
            submitted = st.form_submit_button("Create account", use_container_width=True)
            if submitted:
                try:
                    data = get_api().register(name, email, password, is_host)
                    st.session_state.token = data["token"]
                    st.session_state.user = data["user"]
                    st.session_state.page = "Explore"
                    st.success("Account created!")
                    st.rerun()
                except Exception as exc:
                    show_error(exc)


def render_listing_card(listing):
    location = listing.get("location", {})
    image = (listing.get("images") or ["https://images.unsplash.com/photo-1613977257363-707ba9348227"])[0]
    rating = listing.get("rating", "New")
    col_img, col_info = st.columns([1, 2])
    with col_img:
        st.image(image, use_container_width=True)
    with col_info:
        st.markdown(f"**{listing['title']}**")
        st.caption(f"{location.get('city', '')}, {location.get('country', '')}")
        st.write(f"${listing['price']} / night · ⭐ {rating}")
        if st.button("View details", key=f"view_{listing['_id']}"):
            st.session_state.selected_listing_id = listing["_id"]
            st.session_state.page = "Listing Detail"
            st.rerun()


def render_explore():
    st.header("Find your next stay")

    with st.expander("Search & filters", expanded=True):
        c1, c2, c3, c4 = st.columns(4)
        with c1:
            search = st.text_input("Destination or keyword")
        with c2:
            category = st.selectbox("Category", CATEGORIES)
        with c3:
            min_price = st.number_input("Min price", min_value=0, value=0, step=10)
        with c4:
            max_price = st.number_input("Max price", min_value=0, value=0, step=10)
        guests = st.number_input("Minimum guests", min_value=0, value=0, step=1)

    params = {"search": search}
    if category != "All":
        params["category"] = category
    if min_price > 0:
        params["minPrice"] = min_price
    if max_price > 0:
        params["maxPrice"] = max_price
    if guests > 0:
        params["guests"] = guests

    try:
        listings = get_api().get_listings(**params)
    except Exception as exc:
        show_error(exc)
        return

    if not listings:
        st.info("No stays match your filters.")
        return

    st.subheader(f"{len(listings)} stays available")
    for listing in listings:
        with st.container(border=True):
            render_listing_card(listing)


def render_listing_detail():
    listing_id = st.session_state.selected_listing_id
    if not listing_id:
        st.warning("No listing selected.")
        return

    if st.button("← Back to Explore"):
        st.session_state.page = "Explore"
        st.rerun()

    try:
        listing = get_api().get_listing(listing_id)
        reviews = get_api().get_reviews(listing_id)
    except Exception as exc:
        show_error(exc)
        return

    location = listing.get("location", {})
    images = listing.get("images") or []
    st.title(listing["title"])
    st.caption(f"⭐ {listing.get('rating', 'New')} · {location.get('city')}, {location.get('country')}")

    if images:
        st.image(images[:3], use_container_width=True)

    left, right = st.columns([2, 1])

    with left:
        st.subheader("About this space")
        st.write(listing.get("description", ""))

        st.subheader("Amenities")
        for amenity in listing.get("amenities", []):
            st.markdown(f"- {amenity}")

        st.subheader(f"Reviews ({len(reviews)})")
        for review in reviews:
            user = review.get("user", {})
            st.markdown(f"**{user.get('name', 'Guest')}** · {review.get('rating')} ★")
            st.write(review.get("comment", ""))

        if st.session_state.user:
            with st.form("review_form"):
                st.markdown("**Leave a review**")
                rating = st.selectbox("Rating", [5, 4, 3, 2, 1])
                comment = st.text_area("Comment")
                if st.form_submit_button("Submit review"):
                    try:
                        get_api().create_review(st.session_state.token, listing_id, rating, comment)
                        st.success("Review submitted!")
                        st.rerun()
                    except Exception as exc:
                        show_error(exc)

    with right:
        st.subheader("Reserve")
        today = dt.date.today()
        check_in = st.date_input("Check-in", value=today)
        check_out = st.date_input("Check-out", value=today + dt.timedelta(days=3))
        guests = st.number_input("Guests", min_value=1, max_value=listing.get("guests", 4), value=1)

        nights = max(1, (check_out - check_in).days)
        base = listing["price"] * nights
        cleaning = 60
        service_fee = round(base * 0.12)
        total = base + cleaning + service_fee

        st.markdown(f"- ${listing['price']} x {nights} nights: **${base}**")
        st.markdown(f"- Cleaning fee: **${cleaning}**")
        st.markdown(f"- Service fee: **${service_fee}**")
        st.markdown(f"**Total: ${total}**")

        if st.button("Reserve stay", use_container_width=True, type="primary"):
            if not st.session_state.user:
                st.session_state.page = "Auth"
                st.rerun()
            try:
                get_api().create_booking(
                    st.session_state.token,
                    listing_id,
                    check_in.isoformat(),
                    check_out.isoformat(),
                    guests,
                )
                st.success("Reservation confirmed!")
                st.session_state.page = "My Trips"
                st.rerun()
            except Exception as exc:
                show_error(exc)


def render_my_trips():
    if not st.session_state.user:
        st.warning("Please log in to view your trips.")
        if st.button("Go to login"):
            st.session_state.page = "Auth"
            st.rerun()
        return

    st.header("My Trips")
    try:
        trips = get_api().get_my_trips(st.session_state.token)
    except Exception as exc:
        show_error(exc)
        return

    if not trips:
        st.info("No trips yet. Explore listings to book your first stay.")
        return

    for trip in trips:
        listing = trip.get("listing", {})
        location = listing.get("location", {})
        with st.container(border=True):
            c1, c2 = st.columns([3, 1])
            with c1:
                st.markdown(f"**{listing.get('title', 'Listing')}**")
                st.caption(f"{location.get('city', '')}, {location.get('country', '')}")
                st.write(
                    f"Check-in: {trip.get('checkIn', '')[:10]} · "
                    f"Check-out: {trip.get('checkOut', '')[:10]} · "
                    f"${trip.get('totalPrice', 0)} · {trip.get('status', '')}"
                )
            with c2:
                if trip.get("status") == "Confirmed" and st.button("Cancel", key=f"cancel_{trip['_id']}"):
                    try:
                        get_api().cancel_booking(st.session_state.token, trip["_id"])
                        st.success("Booking cancelled.")
                        st.rerun()
                    except Exception as exc:
                        show_error(exc)


def render_host_dashboard():
    if not st.session_state.user:
        st.warning("Host login required.")
        return

    st.header("Host Dashboard")
    tab_reservations, tab_listings = st.tabs(["Reservations", "My Listings"])

    with tab_reservations:
        try:
            reservations = get_api().get_host_reservations(st.session_state.token)
        except Exception as exc:
            show_error(exc)
            return

        if not reservations:
            st.info("No reservations yet.")
        for reservation in reservations:
            listing = reservation.get("listing", {})
            guest = reservation.get("user", {})
            with st.container(border=True):
                st.markdown(f"**{listing.get('title', 'Listing')}**")
                st.write(
                    f"Guest: {guest.get('name', 'Unknown')} · "
                    f"{reservation.get('checkIn', '')[:10]} → {reservation.get('checkOut', '')[:10]} · "
                    f"${reservation.get('totalPrice', 0)}"
                )

    with tab_listings:
        try:
            listings = get_api().get_host_listings(st.session_state.token)
        except Exception as exc:
            show_error(exc)
            return

        if not listings:
            st.info("You have not listed any properties yet.")
        for listing in listings:
            location = listing.get("location", {})
            with st.container(border=True):
                st.markdown(f"**{listing['title']}**")
                st.caption(f"{location.get('city', '')}, {location.get('country', '')} · ${listing['price']}/night")


def render_owner_services():
    if not st.session_state.user:
        st.warning("Log in with a host account to access owner services.")
        if st.button("Go to login"):
            st.session_state.page = "Auth"
            st.rerun()
        return

    st.header("Mansion Owner Services")
    st.caption("On-demand concierge, staff, and maintenance — always saved to the database.")

    try:
        analytics = get_api().get_owner_analytics(st.session_state.token)
        requests = get_api().get_owner_requests(st.session_state.token)
    except Exception as exc:
        show_error(exc)
        return

    m1, m2, m3, m4 = st.columns(4)
    m1.metric("Monthly Revenue", f"${analytics.get('totalRevenue', 0):,}")
    m2.metric("Occupancy", f"{analytics.get('occupancyRate', 0)}%")
    m3.metric("Avg Nightly Rate", f"${analytics.get('avgNightlyRate', 0)}")
    m4.metric("Guests Hosted", analytics.get("totalGuests", 0))

    st.subheader("Dispatch a service")
    cols = st.columns(3)
    for idx, service in enumerate(OWNER_SERVICES):
        with cols[idx % 3]:
            with st.container(border=True):
                st.markdown(f"**{service['title']}**")
                st.caption(service["badge"])
                st.write(service["price"])
                if st.button("Dispatch", key=f"dispatch_{idx}"):
                    st.session_state.dispatch_service = service["title"]
                    st.rerun()

    if st.session_state.get("dispatch_service"):
        st.divider()
        st.markdown(f"### Dispatch: {st.session_state.dispatch_service}")
        with st.form("dispatch_form"):
            service_date = st.date_input("Service date", value=dt.date.today())
            notes = st.text_area("Notes / instructions")
            c1, c2 = st.columns(2)
            submit = c1.form_submit_button("Confirm dispatch", use_container_width=True)
            cancel = c2.form_submit_button("Cancel", use_container_width=True)
            if cancel:
                st.session_state.dispatch_service = None
                st.rerun()
            if submit:
                try:
                    result = get_api().dispatch_owner_service(
                        st.session_state.token,
                        st.session_state.dispatch_service,
                        service_date.isoformat(),
                        notes,
                    )
                    st.session_state.dispatch_service = None
                    st.success(result.get("message", "Service dispatched!"))
                    st.rerun()
                except Exception as exc:
                    show_error(exc)

    st.subheader("Recent dispatches")
    if not requests:
        st.info("No service requests yet.")
    else:
        for req in requests:
            with st.container(border=True):
                st.markdown(f"**{req['serviceType']}** · {req['status']}")
                st.caption(f"Date: {req['date']} · Ref: {req['id']}")
                if req.get("notes"):
                    st.write(req["notes"])


def render_create_listing():
    if not st.session_state.user:
        st.warning("Log in to create a listing.")
        return

    st.header("List a new property")
    with st.form("create_listing_form"):
        title = st.text_input("Title")
        description = st.text_area("Description")
        category = st.selectbox("Category", CATEGORIES[1:])
        property_type = st.text_input("Property type", value="Entire villa")
        city = st.text_input("City")
        country = st.text_input("Country")
        price = st.number_input("Price per night ($)", min_value=1, value=100)
        guests = st.number_input("Max guests", min_value=1, value=2)
        bedrooms = st.number_input("Bedrooms", min_value=1, value=1)
        beds = st.number_input("Beds", min_value=1, value=1)
        baths = st.number_input("Baths", min_value=1, value=1)
        image_url = st.text_input(
            "Cover image URL",
            value="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
        )
        amenities = st.text_input("Amenities (comma-separated)", value="Wifi, Pool, Kitchen")

        if st.form_submit_button("Publish listing", use_container_width=True):
            try:
                get_api().create_listing(
                    st.session_state.token,
                    {
                        "title": title,
                        "description": description,
                        "category": category,
                        "propertyType": property_type,
                        "city": city,
                        "country": country,
                        "price": price,
                        "guests": guests,
                        "bedrooms": bedrooms,
                        "beds": beds,
                        "baths": baths,
                        "images": [image_url],
                        "amenities": [a.strip() for a in amenities.split(",") if a.strip()],
                    },
                )
                st.success("Listing published!")
                st.session_state.page = "Host Dashboard"
                st.rerun()
            except Exception as exc:
                show_error(exc)


def main():
    init_state()
    render_sidebar()

    page = st.session_state.page
    if page == "Auth":
        render_auth()
    elif page == "Listing Detail":
        render_listing_detail()
    elif page == "My Trips":
        render_my_trips()
    elif page == "Host Dashboard":
        render_host_dashboard()
    elif page == "Owner Services":
        render_owner_services()
    elif page == "Create Listing":
        render_create_listing()
    else:
        render_explore()


if __name__ == "__main__":
    main()
