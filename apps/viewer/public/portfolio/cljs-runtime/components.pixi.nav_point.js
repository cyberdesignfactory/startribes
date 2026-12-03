goog.provide('components.pixi.nav_point');
var module$node_modules$$pixi$react$index=shadow.js.require("module$node_modules$$pixi$react$index", {});
components.pixi.nav_point.pixi_nav_point = (function components$pixi$nav_point$pixi_nav_point(nav_point){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Container,(function (){var nav_point_color = (51);
var nav_point_x = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(nav_point,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"x","x",2099068185)], null));
var nav_point_y = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(nav_point,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"y","y",-1757859776)], null));
var draw = (function (g){
g.clear();

g.beginFill(nav_point_color);

return g.drawCircle((0),(0),(8));
});
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Container,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),nav_point_x,new cljs.core.Keyword(null,"y","y",-1757859776),nav_point_y], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Graphics,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"draw","draw",1358331674),draw], null)], null)], null);
})()], null);
});

//# sourceMappingURL=components.pixi.nav_point.js.map
