goog.provide('game.cycle');
game.cycle.terrain_cycle = (function game$cycle$terrain_cycle(terrain,t){
var delta = cljs.core.mod((t * 0.001),1.0);
var d_radius = (240.0 * (cljs.core.abs((delta - 0.5)) * 0.4));
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(terrain,new cljs.core.Keyword(null,"circles","circles",-1947060917),(function (circles){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = (function game$cycle$terrain_cycle_$_iter__43949(s__43950){
return (new cljs.core.LazySeq(null,(function (){
var s__43950__$1 = s__43950;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__43950__$1);
if(temp__5823__auto__){
var s__43950__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__43950__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__43950__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__43952 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__43951 = (0);
while(true){
if((i__43951 < size__5479__auto__)){
var vec__43983 = cljs.core._nth(c__5478__auto__,i__43951);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43983,(0),null);
var circle = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43983,(1),null);
cljs.core.chunk_append(b__43952,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(circle,new cljs.core.Keyword(null,"radius","radius",-2073122258),(80.0 + d_radius))], null));

var G__44120 = (i__43951 + (1));
i__43951 = G__44120;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__43952),game$cycle$terrain_cycle_$_iter__43949(cljs.core.chunk_rest(s__43950__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__43952),null);
}
} else {
var vec__44008 = cljs.core.first(s__43950__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44008,(0),null);
var circle = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__44008,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(circle,new cljs.core.Keyword(null,"radius","radius",-2073122258),(80.0 + d_radius))], null),game$cycle$terrain_cycle_$_iter__43949(cljs.core.rest(s__43950__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(circles);
})());
}));
});
game.cycle.game_cycle = (function game$cycle$game_cycle(world,t,ship_thrust,ship_rudder,ship_strafe){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(game.features.resource_collection.resource_collection(game.features.resource_creation.resource_creation(game.features.auto_trading.auto_trading(game.features.auto_navigation.auto_navigation(game.features.auto_targetting.auto_targetting(game.features.destruction.destruction(game.features.energy_recharge.energy_recharge(game.features.bullet_expiration.bullet_expiration(game.features.bullet_damage.bullet_damage(game.features.bullet_creation.bullet_creation(game.features.ship_flight.ship_flight_feature(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(world,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264),new cljs.core.Keyword(null,"thrust","thrust",651754168)], null),ship_thrust),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264),new cljs.core.Keyword(null,"rudder","rudder",1071257290)], null),ship_rudder),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264),new cljs.core.Keyword(null,"strafe","strafe",-941299918)], null),ship_strafe),t),t),t),t),t),t),t),t),t),t),t),new cljs.core.Keyword(null,"t","t",-1397832519),t);
});

//# sourceMappingURL=game.cycle.js.map
