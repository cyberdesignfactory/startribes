goog.provide('viewer.missions.m_6');
viewer.missions.m_6.long_str = (function viewer$missions$m_6$long_str(var_args){
var args__5732__auto__ = [];
var len__5726__auto___34964 = arguments.length;
var i__5727__auto___34965 = (0);
while(true){
if((i__5727__auto___34965 < len__5726__auto___34964)){
args__5732__auto__.push((arguments[i__5727__auto___34965]));

var G__34970 = (i__5727__auto___34965 + (1));
i__5727__auto___34965 = G__34970;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return viewer.missions.m_6.long_str.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(viewer.missions.m_6.long_str.cljs$core$IFn$_invoke$arity$variadic = (function (strings){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n",strings);
}));

(viewer.missions.m_6.long_str.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(viewer.missions.m_6.long_str.cljs$lang$applyTo = (function (seq34895){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq34895));
}));

viewer.missions.m_6.mission_6 = (function viewer$missions$m_6$mission_6(){
var y_action_fn = (function (world,tribe_id,id){
var ship = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id,new cljs.core.Keyword(null,"ships","ships",-875113158),id], null));
if(cljs.core.truth_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"g","g",1738089905),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"g-1","g-1",-203706991)], null)))){
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"title","title",636505583),"Attack",new cljs.core.Keyword(null,"description","description",-1428560544),"Destroy the green ship",new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"attack-ship","attack-ship",1760330985),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976),new cljs.core.Keyword(null,"g","g",1738089905),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"g-1","g-1",-203706991)], null);
} else {
if((cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(ship,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),new cljs.core.Keyword(null,"yg","yg",1636711723)], null),(0)) < (20))){
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"title","title",636505583),"Collect",new cljs.core.Keyword(null,"description","description",-1428560544),"Collect the YG resource",new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"collect-resource","collect-resource",-523807979),new cljs.core.Keyword(null,"grade-id","grade-id",612305627),new cljs.core.Keyword(null,"yg","yg",1636711723)], null);
} else {
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"title","title",636505583),"Deliver",new cljs.core.Keyword(null,"description","description",-1428560544),"Deliver to the secondary base",new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"visit-base","visit-base",-1721640974),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976),tribe_id,new cljs.core.Keyword(null,"role","role",-736691072),new cljs.core.Keyword(null,"secondary-2","secondary-2",1648437409)], null);

}
}
});
var y_ship = new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(600),new cljs.core.Keyword(null,"y","y",-1757859776),(-900)], null),new cljs.core.Keyword(null,"rot","rot",757545242),0.5,new cljs.core.Keyword(null,"weapons","weapons",-1983639898),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bullet","bullet",726988937)], null),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"mine","mine",-130428525)], null)], null),new cljs.core.Keyword(null,"action-fn","action-fn",1914929011),y_action_fn], null);
var initial_world = cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(worlds.boxes.simple_boxes_world(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"t","t",-1397832519),(0)], null)),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"bases","bases",-1036892420),new cljs.core.Keyword(null,"y-2","y-2",1886121139)], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"role","role",-736691072),new cljs.core.Keyword(null,"secondary-2","secondary-2",1648437409),new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(900),new cljs.core.Keyword(null,"y","y",-1757859776),(-900)], null)], null)),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264)], null),y_ship),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"g","g",1738089905),new cljs.core.Keyword(null,"bases","bases",-1036892420),new cljs.core.Keyword(null,"g-2","g-2",-1068415368)], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"role","role",-736691072),new cljs.core.Keyword(null,"secondary-1","secondary-1",-2132481754),new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(900),new cljs.core.Keyword(null,"y","y",-1757859776),(900)], null)], null)),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"g","g",1738089905),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"g-1","g-1",-203706991)], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(-600),new cljs.core.Keyword(null,"y","y",-1757859776),(-900)], null),new cljs.core.Keyword(null,"weapons","weapons",-1983639898),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"bullet","bullet",726988937)], null),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"mine","mine",-130428525)], null)], null),new cljs.core.Keyword(null,"inv","inv",1526077438),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"yg","yg",1636711723),(20)], null),new cljs.core.Keyword(null,"target","target",253001721),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"base","base",185279322),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976),new cljs.core.Keyword(null,"g","g",1738089905),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"g-2","g-2",-1068415368)], null)], null));
var success_fn = (function (world){
return (cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(world,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"bases","bases",-1036892420),new cljs.core.Keyword(null,"y-2","y-2",1886121139),new cljs.core.Keyword(null,"inv","inv",1526077438),new cljs.core.Keyword(null,"yg","yg",1636711723)], null),(0)) >= (20));
});
var failure_fn = (function (world){
return (cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(world,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"g","g",1738089905),new cljs.core.Keyword(null,"bases","bases",-1036892420),new cljs.core.Keyword(null,"g-2","g-2",-1068415368),new cljs.core.Keyword(null,"inv","inv",1526077438),new cljs.core.Keyword(null,"yg","yg",1636711723)], null),(0)) >= (20));
});
return cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"description","description",-1428560544),new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"requires","requires",-1201390927),new cljs.core.Keyword(null,"failure-fn","failure-fn",247255060),new cljs.core.Keyword(null,"initial-world","initial-world",-1594518188),new cljs.core.Keyword(null,"accomplished?","accomplished?",534381493),new cljs.core.Keyword(null,"time-limit","time-limit",1828903994),new cljs.core.Keyword(null,"best-time","best-time",-1117112453),new cljs.core.Keyword(null,"success-fn","success-fn",-506864067)],[viewer.missions.m_6.long_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Green are carrying our vitally needed YG resource.","We'll need to 'borrow' it from them, before they deliver it to their base.","You know what to do...  Please deliver it to the yellow base."], 0)),"Loot Resources (from Green)",cljs.core.PersistentVector.EMPTY,failure_fn,initial_world,false,(20),null,success_fn]);
});

//# sourceMappingURL=viewer.missions.m_6.js.map
