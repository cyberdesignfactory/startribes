goog.provide('components.pixi.box');
var module$node_modules$$pixi$react$index=shadow.js.require("module$node_modules$$pixi$react$index", {});
components.pixi.box.pixi_box = (function components$pixi$box$pixi_box(box){
var box_color = (7829367);
var box_inner_color = (8947848);
var box_x = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(box,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null));
var box_y = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(box,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null));
var box_w = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(box,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"w","w",354169001)], null));
var box_h = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(box,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"h","h",1109658740)], null));
var margin = (16);
var draw = (function (g){
g.clear();

g.beginFill(box_color);

g.drawRoundedRect((- (box_w / (2))),(- (box_h / (2))),box_w,box_h,(8));

g.endFill();

g.beginFill(box_inner_color);

g.drawRoundedRect((- ((box_w - margin) / (2))),(- ((box_h - margin) / (2))),(box_w - margin),(box_h - margin),(8));

return g.endFill();
});
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Container,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),box_x,new cljs.core.Keyword(null,"y","y",-1757859776),box_y], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Graphics,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"draw","draw",1358331674),draw], null)], null)], null);
});

//# sourceMappingURL=components.pixi.box.js.map
