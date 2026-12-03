goog.provide('components.pixi.resource');
var module$node_modules$$pixi$react$index=shadow.js.require("module$node_modules$$pixi$react$index", {});
components.pixi.resource.pixi_resource = (function components$pixi$resource$pixi_resource(resource){
var resource_color = new cljs.core.Keyword(null,"colour","colour",2137094554).cljs$core$IFn$_invoke$arity$1(resource);
var resource_x = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(resource,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null));
var resource_y = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(resource,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null));
var size = ((2) * (function (){var x__5090__auto__ = (16);
var y__5091__auto__ = (function (){var x__5087__auto__ = (4);
var y__5088__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(resource,new cljs.core.Keyword(null,"amount","amount",364489504),(1));
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})());
var draw = (function (g){
g.clear();

g.beginFill(resource_color);

return g.drawCircle((0),(0),size);
});
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Container,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),resource_x,new cljs.core.Keyword(null,"y","y",-1757859776),resource_y], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Graphics,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"draw","draw",1358331674),draw], null)], null)], null);
});

//# sourceMappingURL=components.pixi.resource.js.map
