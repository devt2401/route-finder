# Route finder

![A city grid with a blue route from A to B, and the squares that were searched](images/route.jpg)

Draw walls and traffic on a city, drag A and B where you want them, and watch the search spread until it finds a way through: **https://devt2401.github.io/route-finder/**

It runs three searches on the same map and compares them. Dijkstra spreads out evenly and always finds the quickest route. A* finds one just as quick, but it also counts how far away B is, so it usually checks fewer squares. The third ignores traffic and just looks for the fewest squares, which is how you end up with a shorter route that takes longer.

The search is in `finder.js` and the drawing is in `index.html`. Arrow keys and Space work too, if you don't want to use a mouse.

`node --test` runs the tests. One of them makes 500 random maps and checks that A* and Dijkstra always agree on the time.
