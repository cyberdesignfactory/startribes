goog.provide('components.pixi.nav_hint');
var module$node_modules$$pixi$react$index=shadow.js.require("module$node_modules$$pixi$react$index", {});
components.pixi.nav_hint.pixi_nav_hint = (function components$pixi$nav_hint$pixi_nav_hint(nav_hint){
var nav_hint_colour = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(nav_hint,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"colour","colour",2137094554)], null));
var nav_hint_inner_colour = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(nav_hint,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inner-colour","inner-colour",250228360)], null));
var nav_hint_x = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(nav_hint,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null));
var nav_hint_y = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(nav_hint,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null));
var nav_hint_radius = (48);
var nav_hint_rot = cljs.core.get.cljs$core$IFn$_invoke$arity$3(nav_hint,new cljs.core.Keyword(null,"rot","rot",757545242),0.0);
var margin = (16);
var draw = (function (g){
g.clear();

g.beginFill(nav_hint_colour);

g.beginFill(nav_hint_colour);

g.drawRect((-72),(-4),(32),(8));

g.drawRect((40),(-4),(32),(8));

g.drawRect((-4),(-72),(8),(32));

g.drawRect((-4),(40),(8),(32));

return g.endFill();
});
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Container,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),nav_hint_x,new cljs.core.Keyword(null,"y","y",-1757859776),nav_hint_y], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Graphics,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"draw","draw",1358331674),draw,new cljs.core.Keyword(null,"rotation","rotation",-1728051644),((nav_hint_rot * (2)) * Math.PI)], null)], null)], null);
});

//# sourceMappingURL=components.pixi.nav_hint.js.map
