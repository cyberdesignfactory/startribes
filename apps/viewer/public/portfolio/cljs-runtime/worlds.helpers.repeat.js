goog.provide('worlds.helpers.repeat');
worlds.helpers.repeat.repeat_world = (function worlds$helpers$repeat$repeat_world(world,instances){
return worlds.helpers.merge.merge_worlds(cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__34771){
var vec__34779 = p__34771;
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34779,(0),null);
var instance = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34779,(1),null);
return worlds.helpers.prefix.prefix_world_keys(worlds.helpers.translate.translate_world(worlds.helpers.scale.scale_world(world,cljs.core.get.cljs$core$IFn$_invoke$arity$3(instance,new cljs.core.Keyword(null,"scale","scale",-230427353),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),1.0,new cljs.core.Keyword(null,"y","y",-1757859776),1.0], null))),cljs.core.get.cljs$core$IFn$_invoke$arity$3(instance,new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),0.0,new cljs.core.Keyword(null,"y","y",-1757859776),0.0], null))),id);
}),instances));
});

//# sourceMappingURL=worlds.helpers.repeat.js.map
