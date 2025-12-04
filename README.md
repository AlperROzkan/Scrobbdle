# scrobbdle

Party game using the Last FM API. 

## Requirements

- A Last FM API key should be added to the .env file. Follow the instructions on [this link](https://www.last.fm/api/webauth) to get one. When you get it, add it to the .env file as `LASTFM_API_KEY=your_key`.

## Used libraries
- React
- Tanstack : Start
- React Mui


## Games 

### Tagdle

#### Rules
In this game, a user will be chosen, two genres will be chosen from their most listened genres. One of the genres will have their listen count shown, the other will not. The users will have to guess which genre of the two has the most scrobbles. 

#### How it works
Last FM does not provied a way to get the most listened genres of a user. So first, the users most listened artists will be fetched with [user.getTopArtists
](https://www.last.fm/api/show/user.getTopArtists). After that, the genres of the artists will be fetched using [artist.getTopTags](https://www.last.fm/api/show/artist.getTopTags). A weight will be given to each genre based on the number of scrobbles it has.