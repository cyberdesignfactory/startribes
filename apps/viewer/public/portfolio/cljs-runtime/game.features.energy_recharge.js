goog.provide('game.features.energy_recharge');
game.features.energy_recharge.energy_recharge = (function game$features$energy_recharge$energy_recharge(universe,t){
var _BANG_universe = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(universe);
var seq__35717_36427 = cljs.core.seq(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(universe));
var chunk__35718_36428 = null;
var count__35719_36429 = (0);
var i__35720_36430 = (0);
while(true){
if((i__35720_36430 < count__35719_36429)){
var vec__36107_36434 = chunk__35718_36428.cljs$core$IIndexed$_nth$arity$2(null, i__35720_36430);
var tribe_id_36435 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36107_36434,(0),null);
var tribe_36436 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36107_36434,(1),null);
var seq__36113_36440 = cljs.core.seq(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(tribe_36436));
var chunk__36114_36441 = null;
var count__36115_36442 = (0);
var i__36116_36443 = (0);
while(true){
if((i__36116_36443 < count__36115_36442)){
var vec__36164_36444 = chunk__36114_36441.cljs$core$IIndexed$_nth$arity$2(null, i__36116_36443);
var base_id_36445 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36164_36444,(0),null);
var base_36446 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36164_36444,(1),null);
if((cljs.core.get.cljs$core$IFn$_invoke$arity$3(base_36446,new cljs.core.Keyword(null,"energy","energy",129856526),1.0) < 1.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36435,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_36445,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__36113_36440,chunk__36114_36441,count__36115_36442,i__36116_36443,seq__35717_36427,chunk__35718_36428,count__35719_36429,i__35720_36430,vec__36164_36444,base_id_36445,base_36446,vec__36107_36434,tribe_id_36435,tribe_36436,_BANG_universe){
return (function (p1__35710_SHARP_){
return (p1__35710_SHARP_ + 0.002);
});})(seq__36113_36440,chunk__36114_36441,count__36115_36442,i__36116_36443,seq__35717_36427,chunk__35718_36428,count__35719_36429,i__35720_36430,vec__36164_36444,base_id_36445,base_36446,vec__36107_36434,tribe_id_36435,tribe_36436,_BANG_universe))
);
} else {
}


var G__36456 = seq__36113_36440;
var G__36457 = chunk__36114_36441;
var G__36458 = count__36115_36442;
var G__36459 = (i__36116_36443 + (1));
seq__36113_36440 = G__36456;
chunk__36114_36441 = G__36457;
count__36115_36442 = G__36458;
i__36116_36443 = G__36459;
continue;
} else {
var temp__5823__auto___36460 = cljs.core.seq(seq__36113_36440);
if(temp__5823__auto___36460){
var seq__36113_36461__$1 = temp__5823__auto___36460;
if(cljs.core.chunked_seq_QMARK_(seq__36113_36461__$1)){
var c__5525__auto___36462 = cljs.core.chunk_first(seq__36113_36461__$1);
var G__36463 = cljs.core.chunk_rest(seq__36113_36461__$1);
var G__36464 = c__5525__auto___36462;
var G__36465 = cljs.core.count(c__5525__auto___36462);
var G__36466 = (0);
seq__36113_36440 = G__36463;
chunk__36114_36441 = G__36464;
count__36115_36442 = G__36465;
i__36116_36443 = G__36466;
continue;
} else {
var vec__36190_36467 = cljs.core.first(seq__36113_36461__$1);
var base_id_36468 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36190_36467,(0),null);
var base_36469 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36190_36467,(1),null);
if((cljs.core.get.cljs$core$IFn$_invoke$arity$3(base_36469,new cljs.core.Keyword(null,"energy","energy",129856526),1.0) < 1.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36435,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_36468,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__36113_36440,chunk__36114_36441,count__36115_36442,i__36116_36443,seq__35717_36427,chunk__35718_36428,count__35719_36429,i__35720_36430,vec__36190_36467,base_id_36468,base_36469,seq__36113_36461__$1,temp__5823__auto___36460,vec__36107_36434,tribe_id_36435,tribe_36436,_BANG_universe){
return (function (p1__35710_SHARP_){
return (p1__35710_SHARP_ + 0.002);
});})(seq__36113_36440,chunk__36114_36441,count__36115_36442,i__36116_36443,seq__35717_36427,chunk__35718_36428,count__35719_36429,i__35720_36430,vec__36190_36467,base_id_36468,base_36469,seq__36113_36461__$1,temp__5823__auto___36460,vec__36107_36434,tribe_id_36435,tribe_36436,_BANG_universe))
);
} else {
}


var G__36480 = cljs.core.next(seq__36113_36461__$1);
var G__36481 = null;
var G__36482 = (0);
var G__36483 = (0);
seq__36113_36440 = G__36480;
chunk__36114_36441 = G__36481;
count__36115_36442 = G__36482;
i__36116_36443 = G__36483;
continue;
}
} else {
}
}
break;
}

var seq__36198_36484 = cljs.core.seq(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(tribe_36436));
var chunk__36199_36485 = null;
var count__36200_36486 = (0);
var i__36201_36487 = (0);
while(true){
if((i__36201_36487 < count__36200_36486)){
var vec__36223_36489 = chunk__36199_36485.cljs$core$IIndexed$_nth$arity$2(null, i__36201_36487);
var ship_id_36490 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36223_36489,(0),null);
var ship_36491 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36223_36489,(1),null);
if((cljs.core.get.cljs$core$IFn$_invoke$arity$3(ship_36491,new cljs.core.Keyword(null,"energy","energy",129856526),1.0) < 1.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36435,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36490,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__36198_36484,chunk__36199_36485,count__36200_36486,i__36201_36487,seq__35717_36427,chunk__35718_36428,count__35719_36429,i__35720_36430,vec__36223_36489,ship_id_36490,ship_36491,vec__36107_36434,tribe_id_36435,tribe_36436,_BANG_universe){
return (function (p1__35714_SHARP_){
return (p1__35714_SHARP_ + 0.002);
});})(seq__36198_36484,chunk__36199_36485,count__36200_36486,i__36201_36487,seq__35717_36427,chunk__35718_36428,count__35719_36429,i__35720_36430,vec__36223_36489,ship_id_36490,ship_36491,vec__36107_36434,tribe_id_36435,tribe_36436,_BANG_universe))
);
} else {
}


var G__36496 = seq__36198_36484;
var G__36497 = chunk__36199_36485;
var G__36498 = count__36200_36486;
var G__36499 = (i__36201_36487 + (1));
seq__36198_36484 = G__36496;
chunk__36199_36485 = G__36497;
count__36200_36486 = G__36498;
i__36201_36487 = G__36499;
continue;
} else {
var temp__5823__auto___36500 = cljs.core.seq(seq__36198_36484);
if(temp__5823__auto___36500){
var seq__36198_36501__$1 = temp__5823__auto___36500;
if(cljs.core.chunked_seq_QMARK_(seq__36198_36501__$1)){
var c__5525__auto___36502 = cljs.core.chunk_first(seq__36198_36501__$1);
var G__36509 = cljs.core.chunk_rest(seq__36198_36501__$1);
var G__36510 = c__5525__auto___36502;
var G__36511 = cljs.core.count(c__5525__auto___36502);
var G__36512 = (0);
seq__36198_36484 = G__36509;
chunk__36199_36485 = G__36510;
count__36200_36486 = G__36511;
i__36201_36487 = G__36512;
continue;
} else {
var vec__36237_36517 = cljs.core.first(seq__36198_36501__$1);
var ship_id_36518 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36237_36517,(0),null);
var ship_36519 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36237_36517,(1),null);
if((cljs.core.get.cljs$core$IFn$_invoke$arity$3(ship_36519,new cljs.core.Keyword(null,"energy","energy",129856526),1.0) < 1.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36435,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36518,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__36198_36484,chunk__36199_36485,count__36200_36486,i__36201_36487,seq__35717_36427,chunk__35718_36428,count__35719_36429,i__35720_36430,vec__36237_36517,ship_id_36518,ship_36519,seq__36198_36501__$1,temp__5823__auto___36500,vec__36107_36434,tribe_id_36435,tribe_36436,_BANG_universe){
return (function (p1__35714_SHARP_){
return (p1__35714_SHARP_ + 0.002);
});})(seq__36198_36484,chunk__36199_36485,count__36200_36486,i__36201_36487,seq__35717_36427,chunk__35718_36428,count__35719_36429,i__35720_36430,vec__36237_36517,ship_id_36518,ship_36519,seq__36198_36501__$1,temp__5823__auto___36500,vec__36107_36434,tribe_id_36435,tribe_36436,_BANG_universe))
);
} else {
}


var G__36536 = cljs.core.next(seq__36198_36501__$1);
var G__36537 = null;
var G__36538 = (0);
var G__36539 = (0);
seq__36198_36484 = G__36536;
chunk__36199_36485 = G__36537;
count__36200_36486 = G__36538;
i__36201_36487 = G__36539;
continue;
}
} else {
}
}
break;
}


var G__36543 = seq__35717_36427;
var G__36544 = chunk__35718_36428;
var G__36545 = count__35719_36429;
var G__36546 = (i__35720_36430 + (1));
seq__35717_36427 = G__36543;
chunk__35718_36428 = G__36544;
count__35719_36429 = G__36545;
i__35720_36430 = G__36546;
continue;
} else {
var temp__5823__auto___36547 = cljs.core.seq(seq__35717_36427);
if(temp__5823__auto___36547){
var seq__35717_36551__$1 = temp__5823__auto___36547;
if(cljs.core.chunked_seq_QMARK_(seq__35717_36551__$1)){
var c__5525__auto___36552 = cljs.core.chunk_first(seq__35717_36551__$1);
var G__36553 = cljs.core.chunk_rest(seq__35717_36551__$1);
var G__36554 = c__5525__auto___36552;
var G__36555 = cljs.core.count(c__5525__auto___36552);
var G__36556 = (0);
seq__35717_36427 = G__36553;
chunk__35718_36428 = G__36554;
count__35719_36429 = G__36555;
i__35720_36430 = G__36556;
continue;
} else {
var vec__36264_36557 = cljs.core.first(seq__35717_36551__$1);
var tribe_id_36558 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36264_36557,(0),null);
var tribe_36559 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36264_36557,(1),null);
var seq__36276_36563 = cljs.core.seq(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(tribe_36559));
var chunk__36277_36564 = null;
var count__36278_36565 = (0);
var i__36279_36566 = (0);
while(true){
if((i__36279_36566 < count__36278_36565)){
var vec__36305_36567 = chunk__36277_36564.cljs$core$IIndexed$_nth$arity$2(null, i__36279_36566);
var base_id_36568 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36305_36567,(0),null);
var base_36569 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36305_36567,(1),null);
if((cljs.core.get.cljs$core$IFn$_invoke$arity$3(base_36569,new cljs.core.Keyword(null,"energy","energy",129856526),1.0) < 1.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36558,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_36568,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__36276_36563,chunk__36277_36564,count__36278_36565,i__36279_36566,seq__35717_36427,chunk__35718_36428,count__35719_36429,i__35720_36430,vec__36305_36567,base_id_36568,base_36569,vec__36264_36557,tribe_id_36558,tribe_36559,seq__35717_36551__$1,temp__5823__auto___36547,_BANG_universe){
return (function (p1__35710_SHARP_){
return (p1__35710_SHARP_ + 0.002);
});})(seq__36276_36563,chunk__36277_36564,count__36278_36565,i__36279_36566,seq__35717_36427,chunk__35718_36428,count__35719_36429,i__35720_36430,vec__36305_36567,base_id_36568,base_36569,vec__36264_36557,tribe_id_36558,tribe_36559,seq__35717_36551__$1,temp__5823__auto___36547,_BANG_universe))
);
} else {
}


var G__36570 = seq__36276_36563;
var G__36571 = chunk__36277_36564;
var G__36572 = count__36278_36565;
var G__36573 = (i__36279_36566 + (1));
seq__36276_36563 = G__36570;
chunk__36277_36564 = G__36571;
count__36278_36565 = G__36572;
i__36279_36566 = G__36573;
continue;
} else {
var temp__5823__auto___36577__$1 = cljs.core.seq(seq__36276_36563);
if(temp__5823__auto___36577__$1){
var seq__36276_36578__$1 = temp__5823__auto___36577__$1;
if(cljs.core.chunked_seq_QMARK_(seq__36276_36578__$1)){
var c__5525__auto___36579 = cljs.core.chunk_first(seq__36276_36578__$1);
var G__36580 = cljs.core.chunk_rest(seq__36276_36578__$1);
var G__36581 = c__5525__auto___36579;
var G__36582 = cljs.core.count(c__5525__auto___36579);
var G__36583 = (0);
seq__36276_36563 = G__36580;
chunk__36277_36564 = G__36581;
count__36278_36565 = G__36582;
i__36279_36566 = G__36583;
continue;
} else {
var vec__36325_36587 = cljs.core.first(seq__36276_36578__$1);
var base_id_36588 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36325_36587,(0),null);
var base_36589 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36325_36587,(1),null);
if((cljs.core.get.cljs$core$IFn$_invoke$arity$3(base_36589,new cljs.core.Keyword(null,"energy","energy",129856526),1.0) < 1.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36558,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_36588,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__36276_36563,chunk__36277_36564,count__36278_36565,i__36279_36566,seq__35717_36427,chunk__35718_36428,count__35719_36429,i__35720_36430,vec__36325_36587,base_id_36588,base_36589,seq__36276_36578__$1,temp__5823__auto___36577__$1,vec__36264_36557,tribe_id_36558,tribe_36559,seq__35717_36551__$1,temp__5823__auto___36547,_BANG_universe){
return (function (p1__35710_SHARP_){
return (p1__35710_SHARP_ + 0.002);
});})(seq__36276_36563,chunk__36277_36564,count__36278_36565,i__36279_36566,seq__35717_36427,chunk__35718_36428,count__35719_36429,i__35720_36430,vec__36325_36587,base_id_36588,base_36589,seq__36276_36578__$1,temp__5823__auto___36577__$1,vec__36264_36557,tribe_id_36558,tribe_36559,seq__35717_36551__$1,temp__5823__auto___36547,_BANG_universe))
);
} else {
}


var G__36590 = cljs.core.next(seq__36276_36578__$1);
var G__36591 = null;
var G__36592 = (0);
var G__36593 = (0);
seq__36276_36563 = G__36590;
chunk__36277_36564 = G__36591;
count__36278_36565 = G__36592;
i__36279_36566 = G__36593;
continue;
}
} else {
}
}
break;
}

var seq__36347_36595 = cljs.core.seq(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(tribe_36559));
var chunk__36348_36596 = null;
var count__36349_36597 = (0);
var i__36350_36598 = (0);
while(true){
if((i__36350_36598 < count__36349_36597)){
var vec__36396_36599 = chunk__36348_36596.cljs$core$IIndexed$_nth$arity$2(null, i__36350_36598);
var ship_id_36600 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36396_36599,(0),null);
var ship_36601 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36396_36599,(1),null);
if((cljs.core.get.cljs$core$IFn$_invoke$arity$3(ship_36601,new cljs.core.Keyword(null,"energy","energy",129856526),1.0) < 1.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36558,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36600,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__36347_36595,chunk__36348_36596,count__36349_36597,i__36350_36598,seq__35717_36427,chunk__35718_36428,count__35719_36429,i__35720_36430,vec__36396_36599,ship_id_36600,ship_36601,vec__36264_36557,tribe_id_36558,tribe_36559,seq__35717_36551__$1,temp__5823__auto___36547,_BANG_universe){
return (function (p1__35714_SHARP_){
return (p1__35714_SHARP_ + 0.002);
});})(seq__36347_36595,chunk__36348_36596,count__36349_36597,i__36350_36598,seq__35717_36427,chunk__35718_36428,count__35719_36429,i__35720_36430,vec__36396_36599,ship_id_36600,ship_36601,vec__36264_36557,tribe_id_36558,tribe_36559,seq__35717_36551__$1,temp__5823__auto___36547,_BANG_universe))
);
} else {
}


var G__36603 = seq__36347_36595;
var G__36604 = chunk__36348_36596;
var G__36605 = count__36349_36597;
var G__36606 = (i__36350_36598 + (1));
seq__36347_36595 = G__36603;
chunk__36348_36596 = G__36604;
count__36349_36597 = G__36605;
i__36350_36598 = G__36606;
continue;
} else {
var temp__5823__auto___36631__$1 = cljs.core.seq(seq__36347_36595);
if(temp__5823__auto___36631__$1){
var seq__36347_36635__$1 = temp__5823__auto___36631__$1;
if(cljs.core.chunked_seq_QMARK_(seq__36347_36635__$1)){
var c__5525__auto___36642 = cljs.core.chunk_first(seq__36347_36635__$1);
var G__36643 = cljs.core.chunk_rest(seq__36347_36635__$1);
var G__36644 = c__5525__auto___36642;
var G__36645 = cljs.core.count(c__5525__auto___36642);
var G__36646 = (0);
seq__36347_36595 = G__36643;
chunk__36348_36596 = G__36644;
count__36349_36597 = G__36645;
i__36350_36598 = G__36646;
continue;
} else {
var vec__36405_36647 = cljs.core.first(seq__36347_36635__$1);
var ship_id_36648 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36405_36647,(0),null);
var ship_36649 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36405_36647,(1),null);
if((cljs.core.get.cljs$core$IFn$_invoke$arity$3(ship_36649,new cljs.core.Keyword(null,"energy","energy",129856526),1.0) < 1.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.update_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36558,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36648,new cljs.core.Keyword(null,"energy","energy",129856526)], null),((function (seq__36347_36595,chunk__36348_36596,count__36349_36597,i__36350_36598,seq__35717_36427,chunk__35718_36428,count__35719_36429,i__35720_36430,vec__36405_36647,ship_id_36648,ship_36649,seq__36347_36635__$1,temp__5823__auto___36631__$1,vec__36264_36557,tribe_id_36558,tribe_36559,seq__35717_36551__$1,temp__5823__auto___36547,_BANG_universe){
return (function (p1__35714_SHARP_){
return (p1__35714_SHARP_ + 0.002);
});})(seq__36347_36595,chunk__36348_36596,count__36349_36597,i__36350_36598,seq__35717_36427,chunk__35718_36428,count__35719_36429,i__35720_36430,vec__36405_36647,ship_id_36648,ship_36649,seq__36347_36635__$1,temp__5823__auto___36631__$1,vec__36264_36557,tribe_id_36558,tribe_36559,seq__35717_36551__$1,temp__5823__auto___36547,_BANG_universe))
);
} else {
}


var G__36657 = cljs.core.next(seq__36347_36635__$1);
var G__36658 = null;
var G__36659 = (0);
var G__36660 = (0);
seq__36347_36595 = G__36657;
chunk__36348_36596 = G__36658;
count__36349_36597 = G__36659;
i__36350_36598 = G__36660;
continue;
}
} else {
}
}
break;
}


var G__36661 = cljs.core.next(seq__35717_36551__$1);
var G__36662 = null;
var G__36663 = (0);
var G__36664 = (0);
seq__35717_36427 = G__36661;
chunk__35718_36428 = G__36662;
count__35719_36429 = G__36663;
i__35720_36430 = G__36664;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(_BANG_universe);
});

//# sourceMappingURL=game.features.energy_recharge.js.map
