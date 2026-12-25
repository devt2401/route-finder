# Route finder

Draw a city with walls and traffic, then watch a computer search for a way across it. Map apps build on the same kind of search.

![A city grid with a blue route from A to B, and the squares that were searched](images/route.jpg)

## Use it

**[Open it in your browser](https://devt2401.github.io/route-finder/)**, or download the project and open `index.html`. There's nothing to install.

Draw walls or traffic with a mouse or finger, drag A or B somewhere else, and press Find route. You can also move around the map with the arrow keys and draw with Space.

## The three methods

| Method | How it searches |
| :- | :- |
| Dijkstra | Spreads out from A, always taking the quickest square to reach next. Always finds the quickest route |
| A* | Works like Dijkstra but also counts how far away B is, so it searches less in the wrong direction. Its route is just as quick |
| Fewest squares | Ignores traffic, so its route can be shorter but slower |

The table compares all three on the same map.

`finder.js` has the search itself and `index.html` draws it.

## Run the tests

With Node.js installed, run `node --test`. One test checks that A* and Dijkstra agree on 500 random maps.

[Changelog](CHANGELOG.md)
