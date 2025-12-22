# scrobbdle

Party game using the Last FM API.

## Requirements

- A Last FM API key should be added to the .env file. Follow the instructions on [this link](https://www.last.fm/api/webauth) to get one. When you get it, add it to the .env file as `LASTFM_API_KEY=your_key`.

## Used libraries

- React
- Tanstack: Start, Query, Form
- React Mui

## Games

### Tagdle

#### Rules

- In this game, a user's login will be chosen, two genres will be chosen from their most listened genres. 
- The player will have to guess which genre is the most popular among the two.
- The genre at the right will have the score hidden, the genre at the left will have its score revealed.
- A point will be awarded for each correct guess, and the game will end when the players select the genre that is less popular among the two presented genres. The high score will be saved and displayed on the screen.
- When the players get the right genre, the genre that had its popularity previously hidden will be placed on the left of the screen and a new genre will be selected.


#### How it works

Last FM does not provide a way to get the most listened genres of a user. So first, the users most listened artists will be fetched with [user.getTopArtists
](https://www.last.fm/api/show/user.getTopArtists). After that, the genres of the artists will be fetched using [artist.getTopTags](https://www.last.fm/api/show/artist.getTopTags). A weight will be given to each genre based on the number of scrobbles it has.
