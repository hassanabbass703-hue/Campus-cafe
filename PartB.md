# Part B: Where Should the Cafe Keep Its Data?

## Q4: Know Your Databases

| Feature | AsyncStorage | Expo SQLite | Firebase Firestore | Supabase |
|---|---|---|---|---|
| Storage Structure | Stores data in key-value pairs | Stores data in tables and rows | Stores data in collections and documents | Stores data in SQL tables |
| Data Type | Best for simple text and small data | Best for structured data | Best for flexible JSON data | Best for relational data |
| Offline Support | Works without internet | Works without internet | Supports offline data caching | Needs internet unless local storage is added |
| Ideal Use | Saving app settings and favourites | Saving records on the device | Apps that need online data syncing | Managing data shared between users |
| Scalability | Limited to one device | Limited to one device | High | High |

**Official Documentation:**

1. AsyncStorage: https://react-native-async-storage.github.io/async-storage/
2. Expo SQLite: https://docs.expo.dev/versions/latest/sdk/sqlite/
3. Firebase Firestore: https://firebase.google.com/docs/firestore
4. Supabase: https://supabase.com/docs/guides/database

---

## Q5: Decide for the Cafe

### My Database Choices

**a) Menu and prices (changed daily by the owner): Firebase Firestore**

I would choose Firebase Firestore for the menu because the owner can easily update food items and prices. Students can then see the latest menu in the app.

**b) Student's favourite items: AsyncStorage**

I would use AsyncStorage to save favourite food items on the student's phone. It is easy to use and works well for saving small amounts of data.

**c) Cart (before placing an order): AsyncStorage**

I would use AsyncStorage for the cart because students can add or remove items whenever they want. Their cart data will remain saved on the phone, even if they close the app.

**d) Confirmed orders (which the cafe staff must see): Supabase**

I would use Supabase for confirmed orders because it stores information in organized tables. This makes it easier for cafe staff to check and manage student orders.

**e) Student's login session: AsyncStorage**

I would use AsyncStorage to save the login session on the student's phone. This helps students stay signed in when they open the app again.

---

### What Happens If the Internet Goes Down for 1 Hour?

If the cafe's internet stops working for one hour, some features will continue working, while others will have problems.

**What will still work?**

- **Favourite items:** Students can still see their saved favourite items because they are stored on the phone.
- **Cart:** Students can continue adding and removing items from their cart.
- **Login session:** The saved login information will remain available on the phone.
- **Menu and prices:** Previously loaded menu data can still be displayed using Firebase Firestore's offline caching.

**What will stop working?**

- **Confirmed orders:** New orders cannot be sent to Supabase without an internet connection. The cafe staff will not receive new orders until the internet comes back.

### Changing One Choice to Improve Offline Working

I would change the database for confirmed orders from Supabase to Firebase Firestore.

The reason is that Firestore supports offline data storage and synchronization. Students can place orders even when the internet is not working, and the data can be uploaded when the connection returns.

This change would make the cafe app more useful and reliable, especially when there are temporary internet problems.