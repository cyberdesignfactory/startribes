goog.provide('components.pixi.circle');
var module$node_modules$$pixi$react$index=shadow.js.require("module$node_modules$$pixi$react$index", {});
components.pixi.circle.pixi_circle = (function components$pixi$circle$pixi_circle(circle){
var circle_color = (7829367);
var circle_inner_color = (8947848);
var circle_x = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(circle,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null));
var circle_y = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(circle,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null));
var circle_radius = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(circle,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"radius","radius",-2073122258)], null));
var margin = (16);
var draw = (function (g){
g.clear();

g.beginFill(circle_color);

g.drawCircle((0),(0),circle_radius);

g.endFill();

g.beginFill(circle_inner_color);

g.drawCircle((0),(0),(circle_radius - margin));

return g.endFill();
});
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Container,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),circle_x,new cljs.core.Keyword(null,"y","y",-1757859776),circle_y], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Graphics,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"draw","draw",1358331674),draw], null)], null)], null);
});

//# sourceMappingURL=components.pixi.circle.js.map
