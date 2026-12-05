goog.provide('game.features.ship_flight');
game.features.ship_flight.flight_projection = (function game$features$ship_flight$flight_projection(pos,rot,vel,ang_vel,side_vel,terrain,dt_max_250ms){
var ship_angle = (((2) * Math.PI) * rot);
var projected_x = ((new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(pos) + ((((vel / 100.0) * 0.36) * dt_max_250ms) * Math.sin(ship_angle))) + (((side_vel * 0.24) * dt_max_250ms) * Math.cos(ship_angle)));
var projected_y = ((new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(pos) - ((((vel / 100.0) * 0.36) * dt_max_250ms) * Math.cos(ship_angle))) - (((side_vel * -0.24) * dt_max_250ms) * Math.sin(ship_angle)));
var projected_rot = cljs.core.mod((rot + (((ang_vel * 10.0) * 2.4E-4) * dt_max_250ms)),1.0);
var projected_pos = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),projected_x,new cljs.core.Keyword(null,"y","y",-1757859776),projected_y], null);
var _BANG_adjusted_pos = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(projected_pos);
var vec__33481_33499 = terrain;
var seq__33482_33500 = cljs.core.seq(vec__33481_33499);
var first__33483_33501 = cljs.core.first(seq__33482_33500);
var seq__33482_33502__$1 = cljs.core.next(seq__33482_33500);
var __33503 = first__33483_33501;
var first__33483_33504__$1 = cljs.core.first(seq__33482_33502__$1);
var seq__33482_33505__$2 = cljs.core.next(seq__33482_33502__$1);
var props_33506 = first__33483_33504__$1;
var elements_33507 = seq__33482_33505__$2;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(_BANG_adjusted_pos,(function (p1__33480_SHARP_){
return projection.group.pos_after_group(p1__33480_SHARP_,props_33506,elements_33507);
}));

return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),cljs.core.deref(_BANG_adjusted_pos),new cljs.core.Keyword(null,"rot","rot",757545242),projected_rot], null);
});
game.features.ship_flight.update_ship = (function game$features$ship_flight$update_ship(p__33484,terrain,dt_max_250ms){
var vec__33485 = p__33484;
var ship_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33485,(0),null);
var ship = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33485,(1),null);
var pos = cljs.core.get.cljs$core$IFn$_invoke$arity$3(ship,new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),0.0,new cljs.core.Keyword(null,"y","y",-1757859776),0.0], null));
var rot = cljs.core.get.cljs$core$IFn$_invoke$arity$3(ship,new cljs.core.Keyword(null,"rot","rot",757545242),0.0);
var vel = (cljs.core.get.cljs$core$IFn$_invoke$arity$3(ship,new cljs.core.Keyword(null,"thrust","thrust",651754168),0.0) * 100.0);
var ang_vel = (cljs.core.get.cljs$core$IFn$_invoke$arity$3(ship,new cljs.core.Keyword(null,"rudder","rudder",1071257290),0.0) * 0.1);
var side_vel = (cljs.core.get.cljs$core$IFn$_invoke$arity$3(ship,new cljs.core.Keyword(null,"strafe","strafe",-941299918),0.0) * 1.0);
var result = game.features.ship_flight.flight_projection(pos,rot,vel,ang_vel,side_vel,terrain,dt_max_250ms);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_id,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ship,new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(result)),new cljs.core.Keyword(null,"rot","rot",757545242),new cljs.core.Keyword(null,"rot","rot",757545242).cljs$core$IFn$_invoke$arity$1(result))], null);
});
game.features.ship_flight.update_bullet = (function game$features$ship_flight$update_bullet(p__33488,terrain,dt_max_250ms){
var vec__33489 = p__33488;
var bullet_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33489,(0),null);
var bullet = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33489,(1),null);
var pos = cljs.core.get.cljs$core$IFn$_invoke$arity$3(bullet,new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),0.0,new cljs.core.Keyword(null,"y","y",-1757859776),0.0], null));
var rot = cljs.core.get.cljs$core$IFn$_invoke$arity$3(bullet,new cljs.core.Keyword(null,"rot","rot",757545242),0.0);
var vel = new cljs.core.Keyword(null,"vel","vel",-110770822).cljs$core$IFn$_invoke$arity$1(bullet);
var ang_vel = 0.0;
var side_vel = 0.0;
var result = game.features.ship_flight.flight_projection(pos,rot,vel,ang_vel,side_vel,terrain,dt_max_250ms);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bullet_id,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(bullet,new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(result)),new cljs.core.Keyword(null,"rot","rot",757545242),new cljs.core.Keyword(null,"rot","rot",757545242).cljs$core$IFn$_invoke$arity$1(result))], null);
});
game.features.ship_flight.ship_flight_feature = (function game$features$ship_flight$ship_flight_feature(world,t){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(world,new cljs.core.Keyword(null,"tribes","tribes",2033849150),(function (tribes){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__33495){
var vec__33496 = p__33495;
var tribe_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33496,(0),null);
var tribe = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33496,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tribe_id,cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.update.cljs$core$IFn$_invoke$arity$3(tribe,new cljs.core.Keyword(null,"ships","ships",-875113158),(function (ships){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__33493_SHARP_){
return game.features.ship_flight.update_ship(p1__33493_SHARP_,new cljs.core.Keyword(null,"terrain","terrain",704966005).cljs$core$IFn$_invoke$arity$1(world),(10));
}),ships));
})),new cljs.core.Keyword(null,"bullets","bullets",1734809024),(function (bullets){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__33494_SHARP_){
return game.features.ship_flight.update_bullet(p1__33494_SHARP_,new cljs.core.Keyword(null,"terrain","terrain",704966005).cljs$core$IFn$_invoke$arity$1(world),(10));
}),bullets));
}))], null);
}),tribes));
}));
});

//# sourceMappingURL=game.features.ship_flight.js.map
