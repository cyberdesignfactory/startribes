goog.provide('game.features.auto_trading');
game.features.auto_trading.ship_base_collisions = (function game$features$auto_trading$ship_base_collisions(universe){
var _BANG_collisions = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentVector.EMPTY);
var seq__35151_39547 = cljs.core.seq(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(universe));
var chunk__35181_39548 = null;
var count__35182_39549 = (0);
var i__35183_39550 = (0);
while(true){
if((i__35183_39550 < count__35182_39549)){
var vec__37711_39552 = chunk__35181_39548.cljs$core$IIndexed$_nth$arity$2(null, i__35183_39550);
var ship_tribe_id_39553 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37711_39552,(0),null);
var ship_tribe_39554 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37711_39552,(1),null);
var seq__35184_39555 = cljs.core.seq(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(ship_tribe_39554));
var chunk__35197_39556 = null;
var count__35198_39557 = (0);
var i__35199_39558 = (0);
while(true){
if((i__35199_39558 < count__35198_39557)){
var vec__38540_39559 = chunk__35197_39556.cljs$core$IIndexed$_nth$arity$2(null, i__35199_39558);
var ship_id_39560 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38540_39559,(0),null);
var ship_39561 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38540_39559,(1),null);
var seq__35200_39562 = cljs.core.seq(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(universe));
var chunk__35205_39563 = null;
var count__35206_39564 = (0);
var i__35207_39565 = (0);
while(true){
if((i__35207_39565 < count__35206_39564)){
var vec__38621_39566 = chunk__35205_39563.cljs$core$IIndexed$_nth$arity$2(null, i__35207_39565);
var base_tribe_id_39567 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38621_39566,(0),null);
var base_tribe_39568 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38621_39566,(1),null);
var seq__35208_39575 = cljs.core.seq(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(base_tribe_39568));
var chunk__35209_39576 = null;
var count__35210_39577 = (0);
var i__35211_39578 = (0);
while(true){
if((i__35211_39578 < count__35210_39577)){
var vec__38643_39579 = chunk__35209_39576.cljs$core$IIndexed$_nth$arity$2(null, i__35211_39578);
var base_id_39580 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38643_39579,(0),null);
var base_39581 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38643_39579,(1),null);
var ship_pos_39582 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_39561,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var base_pos_39583 = new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_39581);
if((game.features.shared.distance_from_to(ship_pos_39582,base_pos_39583) < 42.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_collisions,cljs.core.conj,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_39553,ship_id_39560,base_tribe_id_39567,base_id_39580], null));
} else {
}


var G__39585 = seq__35208_39575;
var G__39586 = chunk__35209_39576;
var G__39587 = count__35210_39577;
var G__39588 = (i__35211_39578 + (1));
seq__35208_39575 = G__39585;
chunk__35209_39576 = G__39586;
count__35210_39577 = G__39587;
i__35211_39578 = G__39588;
continue;
} else {
var temp__5823__auto___39590 = cljs.core.seq(seq__35208_39575);
if(temp__5823__auto___39590){
var seq__35208_39594__$1 = temp__5823__auto___39590;
if(cljs.core.chunked_seq_QMARK_(seq__35208_39594__$1)){
var c__5525__auto___39595 = cljs.core.chunk_first(seq__35208_39594__$1);
var G__39596 = cljs.core.chunk_rest(seq__35208_39594__$1);
var G__39597 = c__5525__auto___39595;
var G__39598 = cljs.core.count(c__5525__auto___39595);
var G__39599 = (0);
seq__35208_39575 = G__39596;
chunk__35209_39576 = G__39597;
count__35210_39577 = G__39598;
i__35211_39578 = G__39599;
continue;
} else {
var vec__38649_39600 = cljs.core.first(seq__35208_39594__$1);
var base_id_39601 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38649_39600,(0),null);
var base_39602 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38649_39600,(1),null);
var ship_pos_39603 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_39561,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var base_pos_39604 = new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_39602);
if((game.features.shared.distance_from_to(ship_pos_39603,base_pos_39604) < 42.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_collisions,cljs.core.conj,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_39553,ship_id_39560,base_tribe_id_39567,base_id_39601], null));
} else {
}


var G__39605 = cljs.core.next(seq__35208_39594__$1);
var G__39606 = null;
var G__39607 = (0);
var G__39608 = (0);
seq__35208_39575 = G__39605;
chunk__35209_39576 = G__39606;
count__35210_39577 = G__39607;
i__35211_39578 = G__39608;
continue;
}
} else {
}
}
break;
}

var G__39609 = seq__35200_39562;
var G__39610 = chunk__35205_39563;
var G__39611 = count__35206_39564;
var G__39612 = (i__35207_39565 + (1));
seq__35200_39562 = G__39609;
chunk__35205_39563 = G__39610;
count__35206_39564 = G__39611;
i__35207_39565 = G__39612;
continue;
} else {
var temp__5823__auto___39613 = cljs.core.seq(seq__35200_39562);
if(temp__5823__auto___39613){
var seq__35200_39614__$1 = temp__5823__auto___39613;
if(cljs.core.chunked_seq_QMARK_(seq__35200_39614__$1)){
var c__5525__auto___39616 = cljs.core.chunk_first(seq__35200_39614__$1);
var G__39617 = cljs.core.chunk_rest(seq__35200_39614__$1);
var G__39618 = c__5525__auto___39616;
var G__39619 = cljs.core.count(c__5525__auto___39616);
var G__39620 = (0);
seq__35200_39562 = G__39617;
chunk__35205_39563 = G__39618;
count__35206_39564 = G__39619;
i__35207_39565 = G__39620;
continue;
} else {
var vec__38655_39621 = cljs.core.first(seq__35200_39614__$1);
var base_tribe_id_39622 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38655_39621,(0),null);
var base_tribe_39623 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38655_39621,(1),null);
var seq__35201_39624 = cljs.core.seq(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(base_tribe_39623));
var chunk__35202_39625 = null;
var count__35203_39626 = (0);
var i__35204_39627 = (0);
while(true){
if((i__35204_39627 < count__35203_39626)){
var vec__38669_39628 = chunk__35202_39625.cljs$core$IIndexed$_nth$arity$2(null, i__35204_39627);
var base_id_39629 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38669_39628,(0),null);
var base_39630 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38669_39628,(1),null);
var ship_pos_39631 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_39561,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var base_pos_39632 = new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_39630);
if((game.features.shared.distance_from_to(ship_pos_39631,base_pos_39632) < 42.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_collisions,cljs.core.conj,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_39553,ship_id_39560,base_tribe_id_39622,base_id_39629], null));
} else {
}


var G__39633 = seq__35201_39624;
var G__39634 = chunk__35202_39625;
var G__39635 = count__35203_39626;
var G__39636 = (i__35204_39627 + (1));
seq__35201_39624 = G__39633;
chunk__35202_39625 = G__39634;
count__35203_39626 = G__39635;
i__35204_39627 = G__39636;
continue;
} else {
var temp__5823__auto___39637__$1 = cljs.core.seq(seq__35201_39624);
if(temp__5823__auto___39637__$1){
var seq__35201_39638__$1 = temp__5823__auto___39637__$1;
if(cljs.core.chunked_seq_QMARK_(seq__35201_39638__$1)){
var c__5525__auto___39639 = cljs.core.chunk_first(seq__35201_39638__$1);
var G__39640 = cljs.core.chunk_rest(seq__35201_39638__$1);
var G__39641 = c__5525__auto___39639;
var G__39642 = cljs.core.count(c__5525__auto___39639);
var G__39643 = (0);
seq__35201_39624 = G__39640;
chunk__35202_39625 = G__39641;
count__35203_39626 = G__39642;
i__35204_39627 = G__39643;
continue;
} else {
var vec__38675_39644 = cljs.core.first(seq__35201_39638__$1);
var base_id_39645 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38675_39644,(0),null);
var base_39646 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38675_39644,(1),null);
var ship_pos_39647 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_39561,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var base_pos_39648 = new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_39646);
if((game.features.shared.distance_from_to(ship_pos_39647,base_pos_39648) < 42.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_collisions,cljs.core.conj,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_39553,ship_id_39560,base_tribe_id_39622,base_id_39645], null));
} else {
}


var G__39649 = cljs.core.next(seq__35201_39638__$1);
var G__39650 = null;
var G__39651 = (0);
var G__39652 = (0);
seq__35201_39624 = G__39649;
chunk__35202_39625 = G__39650;
count__35203_39626 = G__39651;
i__35204_39627 = G__39652;
continue;
}
} else {
}
}
break;
}

var G__39653 = cljs.core.next(seq__35200_39614__$1);
var G__39654 = null;
var G__39655 = (0);
var G__39656 = (0);
seq__35200_39562 = G__39653;
chunk__35205_39563 = G__39654;
count__35206_39564 = G__39655;
i__35207_39565 = G__39656;
continue;
}
} else {
}
}
break;
}

var G__39657 = seq__35184_39555;
var G__39658 = chunk__35197_39556;
var G__39659 = count__35198_39557;
var G__39660 = (i__35199_39558 + (1));
seq__35184_39555 = G__39657;
chunk__35197_39556 = G__39658;
count__35198_39557 = G__39659;
i__35199_39558 = G__39660;
continue;
} else {
var temp__5823__auto___39661 = cljs.core.seq(seq__35184_39555);
if(temp__5823__auto___39661){
var seq__35184_39662__$1 = temp__5823__auto___39661;
if(cljs.core.chunked_seq_QMARK_(seq__35184_39662__$1)){
var c__5525__auto___39663 = cljs.core.chunk_first(seq__35184_39662__$1);
var G__39664 = cljs.core.chunk_rest(seq__35184_39662__$1);
var G__39665 = c__5525__auto___39663;
var G__39666 = cljs.core.count(c__5525__auto___39663);
var G__39667 = (0);
seq__35184_39555 = G__39664;
chunk__35197_39556 = G__39665;
count__35198_39557 = G__39666;
i__35199_39558 = G__39667;
continue;
} else {
var vec__38683_39668 = cljs.core.first(seq__35184_39662__$1);
var ship_id_39669 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38683_39668,(0),null);
var ship_39670 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38683_39668,(1),null);
var seq__35185_39671 = cljs.core.seq(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(universe));
var chunk__35190_39672 = null;
var count__35191_39673 = (0);
var i__35192_39674 = (0);
while(true){
if((i__35192_39674 < count__35191_39673)){
var vec__38754_39675 = chunk__35190_39672.cljs$core$IIndexed$_nth$arity$2(null, i__35192_39674);
var base_tribe_id_39676 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38754_39675,(0),null);
var base_tribe_39677 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38754_39675,(1),null);
var seq__35193_39678 = cljs.core.seq(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(base_tribe_39677));
var chunk__35194_39679 = null;
var count__35195_39680 = (0);
var i__35196_39681 = (0);
while(true){
if((i__35196_39681 < count__35195_39680)){
var vec__38767_39682 = chunk__35194_39679.cljs$core$IIndexed$_nth$arity$2(null, i__35196_39681);
var base_id_39683 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38767_39682,(0),null);
var base_39684 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38767_39682,(1),null);
var ship_pos_39688 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_39670,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var base_pos_39689 = new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_39684);
if((game.features.shared.distance_from_to(ship_pos_39688,base_pos_39689) < 42.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_collisions,cljs.core.conj,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_39553,ship_id_39669,base_tribe_id_39676,base_id_39683], null));
} else {
}


var G__39694 = seq__35193_39678;
var G__39695 = chunk__35194_39679;
var G__39696 = count__35195_39680;
var G__39697 = (i__35196_39681 + (1));
seq__35193_39678 = G__39694;
chunk__35194_39679 = G__39695;
count__35195_39680 = G__39696;
i__35196_39681 = G__39697;
continue;
} else {
var temp__5823__auto___39700__$1 = cljs.core.seq(seq__35193_39678);
if(temp__5823__auto___39700__$1){
var seq__35193_39703__$1 = temp__5823__auto___39700__$1;
if(cljs.core.chunked_seq_QMARK_(seq__35193_39703__$1)){
var c__5525__auto___39704 = cljs.core.chunk_first(seq__35193_39703__$1);
var G__39705 = cljs.core.chunk_rest(seq__35193_39703__$1);
var G__39706 = c__5525__auto___39704;
var G__39707 = cljs.core.count(c__5525__auto___39704);
var G__39708 = (0);
seq__35193_39678 = G__39705;
chunk__35194_39679 = G__39706;
count__35195_39680 = G__39707;
i__35196_39681 = G__39708;
continue;
} else {
var vec__38775_39709 = cljs.core.first(seq__35193_39703__$1);
var base_id_39710 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38775_39709,(0),null);
var base_39711 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38775_39709,(1),null);
var ship_pos_39712 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_39670,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var base_pos_39713 = new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_39711);
if((game.features.shared.distance_from_to(ship_pos_39712,base_pos_39713) < 42.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_collisions,cljs.core.conj,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_39553,ship_id_39669,base_tribe_id_39676,base_id_39710], null));
} else {
}


var G__39714 = cljs.core.next(seq__35193_39703__$1);
var G__39715 = null;
var G__39716 = (0);
var G__39717 = (0);
seq__35193_39678 = G__39714;
chunk__35194_39679 = G__39715;
count__35195_39680 = G__39716;
i__35196_39681 = G__39717;
continue;
}
} else {
}
}
break;
}

var G__39718 = seq__35185_39671;
var G__39719 = chunk__35190_39672;
var G__39720 = count__35191_39673;
var G__39721 = (i__35192_39674 + (1));
seq__35185_39671 = G__39718;
chunk__35190_39672 = G__39719;
count__35191_39673 = G__39720;
i__35192_39674 = G__39721;
continue;
} else {
var temp__5823__auto___39722__$1 = cljs.core.seq(seq__35185_39671);
if(temp__5823__auto___39722__$1){
var seq__35185_39723__$1 = temp__5823__auto___39722__$1;
if(cljs.core.chunked_seq_QMARK_(seq__35185_39723__$1)){
var c__5525__auto___39724 = cljs.core.chunk_first(seq__35185_39723__$1);
var G__39725 = cljs.core.chunk_rest(seq__35185_39723__$1);
var G__39726 = c__5525__auto___39724;
var G__39727 = cljs.core.count(c__5525__auto___39724);
var G__39728 = (0);
seq__35185_39671 = G__39725;
chunk__35190_39672 = G__39726;
count__35191_39673 = G__39727;
i__35192_39674 = G__39728;
continue;
} else {
var vec__38790_39730 = cljs.core.first(seq__35185_39723__$1);
var base_tribe_id_39731 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38790_39730,(0),null);
var base_tribe_39732 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38790_39730,(1),null);
var seq__35186_39733 = cljs.core.seq(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(base_tribe_39732));
var chunk__35187_39734 = null;
var count__35188_39735 = (0);
var i__35189_39736 = (0);
while(true){
if((i__35189_39736 < count__35188_39735)){
var vec__38808_39737 = chunk__35187_39734.cljs$core$IIndexed$_nth$arity$2(null, i__35189_39736);
var base_id_39738 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38808_39737,(0),null);
var base_39739 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38808_39737,(1),null);
var ship_pos_39740 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_39670,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var base_pos_39741 = new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_39739);
if((game.features.shared.distance_from_to(ship_pos_39740,base_pos_39741) < 42.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_collisions,cljs.core.conj,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_39553,ship_id_39669,base_tribe_id_39731,base_id_39738], null));
} else {
}


var G__39743 = seq__35186_39733;
var G__39744 = chunk__35187_39734;
var G__39745 = count__35188_39735;
var G__39746 = (i__35189_39736 + (1));
seq__35186_39733 = G__39743;
chunk__35187_39734 = G__39744;
count__35188_39735 = G__39745;
i__35189_39736 = G__39746;
continue;
} else {
var temp__5823__auto___39747__$2 = cljs.core.seq(seq__35186_39733);
if(temp__5823__auto___39747__$2){
var seq__35186_39748__$1 = temp__5823__auto___39747__$2;
if(cljs.core.chunked_seq_QMARK_(seq__35186_39748__$1)){
var c__5525__auto___39749 = cljs.core.chunk_first(seq__35186_39748__$1);
var G__39750 = cljs.core.chunk_rest(seq__35186_39748__$1);
var G__39751 = c__5525__auto___39749;
var G__39752 = cljs.core.count(c__5525__auto___39749);
var G__39753 = (0);
seq__35186_39733 = G__39750;
chunk__35187_39734 = G__39751;
count__35188_39735 = G__39752;
i__35189_39736 = G__39753;
continue;
} else {
var vec__38813_39754 = cljs.core.first(seq__35186_39748__$1);
var base_id_39755 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38813_39754,(0),null);
var base_39756 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38813_39754,(1),null);
var ship_pos_39757 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_39670,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var base_pos_39758 = new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_39756);
if((game.features.shared.distance_from_to(ship_pos_39757,base_pos_39758) < 42.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_collisions,cljs.core.conj,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_39553,ship_id_39669,base_tribe_id_39731,base_id_39755], null));
} else {
}


var G__39759 = cljs.core.next(seq__35186_39748__$1);
var G__39760 = null;
var G__39761 = (0);
var G__39762 = (0);
seq__35186_39733 = G__39759;
chunk__35187_39734 = G__39760;
count__35188_39735 = G__39761;
i__35189_39736 = G__39762;
continue;
}
} else {
}
}
break;
}

var G__39763 = cljs.core.next(seq__35185_39723__$1);
var G__39764 = null;
var G__39765 = (0);
var G__39766 = (0);
seq__35185_39671 = G__39763;
chunk__35190_39672 = G__39764;
count__35191_39673 = G__39765;
i__35192_39674 = G__39766;
continue;
}
} else {
}
}
break;
}

var G__39767 = cljs.core.next(seq__35184_39662__$1);
var G__39768 = null;
var G__39769 = (0);
var G__39770 = (0);
seq__35184_39555 = G__39767;
chunk__35197_39556 = G__39768;
count__35198_39557 = G__39769;
i__35199_39558 = G__39770;
continue;
}
} else {
}
}
break;
}

var G__39771 = seq__35151_39547;
var G__39772 = chunk__35181_39548;
var G__39773 = count__35182_39549;
var G__39774 = (i__35183_39550 + (1));
seq__35151_39547 = G__39771;
chunk__35181_39548 = G__39772;
count__35182_39549 = G__39773;
i__35183_39550 = G__39774;
continue;
} else {
var temp__5823__auto___39775 = cljs.core.seq(seq__35151_39547);
if(temp__5823__auto___39775){
var seq__35151_39776__$1 = temp__5823__auto___39775;
if(cljs.core.chunked_seq_QMARK_(seq__35151_39776__$1)){
var c__5525__auto___39777 = cljs.core.chunk_first(seq__35151_39776__$1);
var G__39778 = cljs.core.chunk_rest(seq__35151_39776__$1);
var G__39779 = c__5525__auto___39777;
var G__39780 = cljs.core.count(c__5525__auto___39777);
var G__39781 = (0);
seq__35151_39547 = G__39778;
chunk__35181_39548 = G__39779;
count__35182_39549 = G__39780;
i__35183_39550 = G__39781;
continue;
} else {
var vec__38821_39782 = cljs.core.first(seq__35151_39776__$1);
var ship_tribe_id_39783 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38821_39782,(0),null);
var ship_tribe_39784 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__38821_39782,(1),null);
var seq__35152_39785 = cljs.core.seq(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(ship_tribe_39784));
var chunk__35165_39786 = null;
var count__35166_39787 = (0);
var i__35167_39788 = (0);
while(true){
if((i__35167_39788 < count__35166_39787)){
var vec__39042_39789 = chunk__35165_39786.cljs$core$IIndexed$_nth$arity$2(null, i__35167_39788);
var ship_id_39790 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39042_39789,(0),null);
var ship_39791 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39042_39789,(1),null);
var seq__35168_39795 = cljs.core.seq(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(universe));
var chunk__35174_39796 = null;
var count__35175_39797 = (0);
var i__35176_39798 = (0);
while(true){
if((i__35176_39798 < count__35175_39797)){
var vec__39096_39804 = chunk__35174_39796.cljs$core$IIndexed$_nth$arity$2(null, i__35176_39798);
var base_tribe_id_39805 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39096_39804,(0),null);
var base_tribe_39806 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39096_39804,(1),null);
var seq__35177_39809 = cljs.core.seq(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(base_tribe_39806));
var chunk__35178_39810 = null;
var count__35179_39811 = (0);
var i__35180_39812 = (0);
while(true){
if((i__35180_39812 < count__35179_39811)){
var vec__39109_39813 = chunk__35178_39810.cljs$core$IIndexed$_nth$arity$2(null, i__35180_39812);
var base_id_39814 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39109_39813,(0),null);
var base_39815 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39109_39813,(1),null);
var ship_pos_39817 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_39791,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var base_pos_39818 = new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_39815);
if((game.features.shared.distance_from_to(ship_pos_39817,base_pos_39818) < 42.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_collisions,cljs.core.conj,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_39783,ship_id_39790,base_tribe_id_39805,base_id_39814], null));
} else {
}


var G__39820 = seq__35177_39809;
var G__39821 = chunk__35178_39810;
var G__39822 = count__35179_39811;
var G__39823 = (i__35180_39812 + (1));
seq__35177_39809 = G__39820;
chunk__35178_39810 = G__39821;
count__35179_39811 = G__39822;
i__35180_39812 = G__39823;
continue;
} else {
var temp__5823__auto___39824__$1 = cljs.core.seq(seq__35177_39809);
if(temp__5823__auto___39824__$1){
var seq__35177_39825__$1 = temp__5823__auto___39824__$1;
if(cljs.core.chunked_seq_QMARK_(seq__35177_39825__$1)){
var c__5525__auto___39826 = cljs.core.chunk_first(seq__35177_39825__$1);
var G__39827 = cljs.core.chunk_rest(seq__35177_39825__$1);
var G__39828 = c__5525__auto___39826;
var G__39829 = cljs.core.count(c__5525__auto___39826);
var G__39830 = (0);
seq__35177_39809 = G__39827;
chunk__35178_39810 = G__39828;
count__35179_39811 = G__39829;
i__35180_39812 = G__39830;
continue;
} else {
var vec__39112_39831 = cljs.core.first(seq__35177_39825__$1);
var base_id_39832 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39112_39831,(0),null);
var base_39834 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39112_39831,(1),null);
var ship_pos_39835 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_39791,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var base_pos_39836 = new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_39834);
if((game.features.shared.distance_from_to(ship_pos_39835,base_pos_39836) < 42.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_collisions,cljs.core.conj,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_39783,ship_id_39790,base_tribe_id_39805,base_id_39832], null));
} else {
}


var G__39838 = cljs.core.next(seq__35177_39825__$1);
var G__39839 = null;
var G__39840 = (0);
var G__39841 = (0);
seq__35177_39809 = G__39838;
chunk__35178_39810 = G__39839;
count__35179_39811 = G__39840;
i__35180_39812 = G__39841;
continue;
}
} else {
}
}
break;
}

var G__39842 = seq__35168_39795;
var G__39843 = chunk__35174_39796;
var G__39844 = count__35175_39797;
var G__39845 = (i__35176_39798 + (1));
seq__35168_39795 = G__39842;
chunk__35174_39796 = G__39843;
count__35175_39797 = G__39844;
i__35176_39798 = G__39845;
continue;
} else {
var temp__5823__auto___39846__$1 = cljs.core.seq(seq__35168_39795);
if(temp__5823__auto___39846__$1){
var seq__35168_39848__$1 = temp__5823__auto___39846__$1;
if(cljs.core.chunked_seq_QMARK_(seq__35168_39848__$1)){
var c__5525__auto___39849 = cljs.core.chunk_first(seq__35168_39848__$1);
var G__39850 = cljs.core.chunk_rest(seq__35168_39848__$1);
var G__39851 = c__5525__auto___39849;
var G__39852 = cljs.core.count(c__5525__auto___39849);
var G__39853 = (0);
seq__35168_39795 = G__39850;
chunk__35174_39796 = G__39851;
count__35175_39797 = G__39852;
i__35176_39798 = G__39853;
continue;
} else {
var vec__39118_39854 = cljs.core.first(seq__35168_39848__$1);
var base_tribe_id_39855 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39118_39854,(0),null);
var base_tribe_39856 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39118_39854,(1),null);
var seq__35169_39858 = cljs.core.seq(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(base_tribe_39856));
var chunk__35170_39859 = null;
var count__35171_39860 = (0);
var i__35172_39861 = (0);
while(true){
if((i__35172_39861 < count__35171_39860)){
var vec__39131_39862 = chunk__35170_39859.cljs$core$IIndexed$_nth$arity$2(null, i__35172_39861);
var base_id_39863 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39131_39862,(0),null);
var base_39864 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39131_39862,(1),null);
var ship_pos_39865 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_39791,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var base_pos_39866 = new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_39864);
if((game.features.shared.distance_from_to(ship_pos_39865,base_pos_39866) < 42.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_collisions,cljs.core.conj,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_39783,ship_id_39790,base_tribe_id_39855,base_id_39863], null));
} else {
}


var G__39867 = seq__35169_39858;
var G__39868 = chunk__35170_39859;
var G__39869 = count__35171_39860;
var G__39870 = (i__35172_39861 + (1));
seq__35169_39858 = G__39867;
chunk__35170_39859 = G__39868;
count__35171_39860 = G__39869;
i__35172_39861 = G__39870;
continue;
} else {
var temp__5823__auto___39871__$2 = cljs.core.seq(seq__35169_39858);
if(temp__5823__auto___39871__$2){
var seq__35169_39872__$1 = temp__5823__auto___39871__$2;
if(cljs.core.chunked_seq_QMARK_(seq__35169_39872__$1)){
var c__5525__auto___39873 = cljs.core.chunk_first(seq__35169_39872__$1);
var G__39874 = cljs.core.chunk_rest(seq__35169_39872__$1);
var G__39875 = c__5525__auto___39873;
var G__39876 = cljs.core.count(c__5525__auto___39873);
var G__39877 = (0);
seq__35169_39858 = G__39874;
chunk__35170_39859 = G__39875;
count__35171_39860 = G__39876;
i__35172_39861 = G__39877;
continue;
} else {
var vec__39138_39878 = cljs.core.first(seq__35169_39872__$1);
var base_id_39879 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39138_39878,(0),null);
var base_39880 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39138_39878,(1),null);
var ship_pos_39881 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_39791,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var base_pos_39882 = new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_39880);
if((game.features.shared.distance_from_to(ship_pos_39881,base_pos_39882) < 42.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_collisions,cljs.core.conj,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_39783,ship_id_39790,base_tribe_id_39855,base_id_39879], null));
} else {
}


var G__39883 = cljs.core.next(seq__35169_39872__$1);
var G__39884 = null;
var G__39885 = (0);
var G__39886 = (0);
seq__35169_39858 = G__39883;
chunk__35170_39859 = G__39884;
count__35171_39860 = G__39885;
i__35172_39861 = G__39886;
continue;
}
} else {
}
}
break;
}

var G__39887 = cljs.core.next(seq__35168_39848__$1);
var G__39888 = null;
var G__39889 = (0);
var G__39890 = (0);
seq__35168_39795 = G__39887;
chunk__35174_39796 = G__39888;
count__35175_39797 = G__39889;
i__35176_39798 = G__39890;
continue;
}
} else {
}
}
break;
}

var G__39891 = seq__35152_39785;
var G__39892 = chunk__35165_39786;
var G__39893 = count__35166_39787;
var G__39894 = (i__35167_39788 + (1));
seq__35152_39785 = G__39891;
chunk__35165_39786 = G__39892;
count__35166_39787 = G__39893;
i__35167_39788 = G__39894;
continue;
} else {
var temp__5823__auto___39895__$1 = cljs.core.seq(seq__35152_39785);
if(temp__5823__auto___39895__$1){
var seq__35152_39896__$1 = temp__5823__auto___39895__$1;
if(cljs.core.chunked_seq_QMARK_(seq__35152_39896__$1)){
var c__5525__auto___39900 = cljs.core.chunk_first(seq__35152_39896__$1);
var G__39901 = cljs.core.chunk_rest(seq__35152_39896__$1);
var G__39902 = c__5525__auto___39900;
var G__39903 = cljs.core.count(c__5525__auto___39900);
var G__39904 = (0);
seq__35152_39785 = G__39901;
chunk__35165_39786 = G__39902;
count__35166_39787 = G__39903;
i__35167_39788 = G__39904;
continue;
} else {
var vec__39144_39905 = cljs.core.first(seq__35152_39896__$1);
var ship_id_39906 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39144_39905,(0),null);
var ship_39907 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39144_39905,(1),null);
var seq__35153_39908 = cljs.core.seq(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(universe));
var chunk__35158_39909 = null;
var count__35159_39910 = (0);
var i__35160_39911 = (0);
while(true){
if((i__35160_39911 < count__35159_39910)){
var vec__39218_39912 = chunk__35158_39909.cljs$core$IIndexed$_nth$arity$2(null, i__35160_39911);
var base_tribe_id_39913 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39218_39912,(0),null);
var base_tribe_39914 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39218_39912,(1),null);
var seq__35161_39915 = cljs.core.seq(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(base_tribe_39914));
var chunk__35162_39916 = null;
var count__35163_39917 = (0);
var i__35164_39918 = (0);
while(true){
if((i__35164_39918 < count__35163_39917)){
var vec__39234_39920 = chunk__35162_39916.cljs$core$IIndexed$_nth$arity$2(null, i__35164_39918);
var base_id_39921 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39234_39920,(0),null);
var base_39922 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39234_39920,(1),null);
var ship_pos_39923 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_39907,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var base_pos_39924 = new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_39922);
if((game.features.shared.distance_from_to(ship_pos_39923,base_pos_39924) < 42.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_collisions,cljs.core.conj,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_39783,ship_id_39906,base_tribe_id_39913,base_id_39921], null));
} else {
}


var G__39925 = seq__35161_39915;
var G__39926 = chunk__35162_39916;
var G__39927 = count__35163_39917;
var G__39928 = (i__35164_39918 + (1));
seq__35161_39915 = G__39925;
chunk__35162_39916 = G__39926;
count__35163_39917 = G__39927;
i__35164_39918 = G__39928;
continue;
} else {
var temp__5823__auto___39929__$2 = cljs.core.seq(seq__35161_39915);
if(temp__5823__auto___39929__$2){
var seq__35161_39931__$1 = temp__5823__auto___39929__$2;
if(cljs.core.chunked_seq_QMARK_(seq__35161_39931__$1)){
var c__5525__auto___39932 = cljs.core.chunk_first(seq__35161_39931__$1);
var G__39933 = cljs.core.chunk_rest(seq__35161_39931__$1);
var G__39934 = c__5525__auto___39932;
var G__39935 = cljs.core.count(c__5525__auto___39932);
var G__39936 = (0);
seq__35161_39915 = G__39933;
chunk__35162_39916 = G__39934;
count__35163_39917 = G__39935;
i__35164_39918 = G__39936;
continue;
} else {
var vec__39240_39937 = cljs.core.first(seq__35161_39931__$1);
var base_id_39938 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39240_39937,(0),null);
var base_39939 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39240_39937,(1),null);
var ship_pos_39940 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_39907,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var base_pos_39941 = new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_39939);
if((game.features.shared.distance_from_to(ship_pos_39940,base_pos_39941) < 42.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_collisions,cljs.core.conj,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_39783,ship_id_39906,base_tribe_id_39913,base_id_39938], null));
} else {
}


var G__39942 = cljs.core.next(seq__35161_39931__$1);
var G__39943 = null;
var G__39944 = (0);
var G__39945 = (0);
seq__35161_39915 = G__39942;
chunk__35162_39916 = G__39943;
count__35163_39917 = G__39944;
i__35164_39918 = G__39945;
continue;
}
} else {
}
}
break;
}

var G__39946 = seq__35153_39908;
var G__39947 = chunk__35158_39909;
var G__39948 = count__35159_39910;
var G__39949 = (i__35160_39911 + (1));
seq__35153_39908 = G__39946;
chunk__35158_39909 = G__39947;
count__35159_39910 = G__39948;
i__35160_39911 = G__39949;
continue;
} else {
var temp__5823__auto___39950__$2 = cljs.core.seq(seq__35153_39908);
if(temp__5823__auto___39950__$2){
var seq__35153_39951__$1 = temp__5823__auto___39950__$2;
if(cljs.core.chunked_seq_QMARK_(seq__35153_39951__$1)){
var c__5525__auto___39952 = cljs.core.chunk_first(seq__35153_39951__$1);
var G__39954 = cljs.core.chunk_rest(seq__35153_39951__$1);
var G__39955 = c__5525__auto___39952;
var G__39956 = cljs.core.count(c__5525__auto___39952);
var G__39957 = (0);
seq__35153_39908 = G__39954;
chunk__35158_39909 = G__39955;
count__35159_39910 = G__39956;
i__35160_39911 = G__39957;
continue;
} else {
var vec__39246_39958 = cljs.core.first(seq__35153_39951__$1);
var base_tribe_id_39959 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39246_39958,(0),null);
var base_tribe_39960 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39246_39958,(1),null);
var seq__35154_39961 = cljs.core.seq(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(base_tribe_39960));
var chunk__35155_39962 = null;
var count__35156_39963 = (0);
var i__35157_39964 = (0);
while(true){
if((i__35157_39964 < count__35156_39963)){
var vec__39261_39965 = chunk__35155_39962.cljs$core$IIndexed$_nth$arity$2(null, i__35157_39964);
var base_id_39966 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39261_39965,(0),null);
var base_39967 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39261_39965,(1),null);
var ship_pos_39968 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_39907,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var base_pos_39969 = new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_39967);
if((game.features.shared.distance_from_to(ship_pos_39968,base_pos_39969) < 42.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_collisions,cljs.core.conj,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_39783,ship_id_39906,base_tribe_id_39959,base_id_39966], null));
} else {
}


var G__39970 = seq__35154_39961;
var G__39971 = chunk__35155_39962;
var G__39972 = count__35156_39963;
var G__39973 = (i__35157_39964 + (1));
seq__35154_39961 = G__39970;
chunk__35155_39962 = G__39971;
count__35156_39963 = G__39972;
i__35157_39964 = G__39973;
continue;
} else {
var temp__5823__auto___39974__$3 = cljs.core.seq(seq__35154_39961);
if(temp__5823__auto___39974__$3){
var seq__35154_39975__$1 = temp__5823__auto___39974__$3;
if(cljs.core.chunked_seq_QMARK_(seq__35154_39975__$1)){
var c__5525__auto___39976 = cljs.core.chunk_first(seq__35154_39975__$1);
var G__39977 = cljs.core.chunk_rest(seq__35154_39975__$1);
var G__39978 = c__5525__auto___39976;
var G__39979 = cljs.core.count(c__5525__auto___39976);
var G__39980 = (0);
seq__35154_39961 = G__39977;
chunk__35155_39962 = G__39978;
count__35156_39963 = G__39979;
i__35157_39964 = G__39980;
continue;
} else {
var vec__39267_39981 = cljs.core.first(seq__35154_39975__$1);
var base_id_39982 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39267_39981,(0),null);
var base_39983 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39267_39981,(1),null);
var ship_pos_39984 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_39907,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var base_pos_39985 = new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_39983);
if((game.features.shared.distance_from_to(ship_pos_39984,base_pos_39985) < 42.0)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_collisions,cljs.core.conj,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_39783,ship_id_39906,base_tribe_id_39959,base_id_39982], null));
} else {
}


var G__39989 = cljs.core.next(seq__35154_39975__$1);
var G__39990 = null;
var G__39991 = (0);
var G__39992 = (0);
seq__35154_39961 = G__39989;
chunk__35155_39962 = G__39990;
count__35156_39963 = G__39991;
i__35157_39964 = G__39992;
continue;
}
} else {
}
}
break;
}

var G__39993 = cljs.core.next(seq__35153_39951__$1);
var G__39994 = null;
var G__39995 = (0);
var G__39996 = (0);
seq__35153_39908 = G__39993;
chunk__35158_39909 = G__39994;
count__35159_39910 = G__39995;
i__35160_39911 = G__39996;
continue;
}
} else {
}
}
break;
}

var G__39997 = cljs.core.next(seq__35152_39896__$1);
var G__39998 = null;
var G__39999 = (0);
var G__40000 = (0);
seq__35152_39785 = G__39997;
chunk__35165_39786 = G__39998;
count__35166_39787 = G__39999;
i__35167_39788 = G__40000;
continue;
}
} else {
}
}
break;
}

var G__40001 = cljs.core.next(seq__35151_39776__$1);
var G__40002 = null;
var G__40003 = (0);
var G__40004 = (0);
seq__35151_39547 = G__40001;
chunk__35181_39548 = G__40002;
count__35182_39549 = G__40003;
i__35183_39550 = G__40004;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(_BANG_collisions);
});
game.features.auto_trading.ship_base_trades = (function game$features$auto_trading$ship_base_trades(collisions,universe){
var _BANG_trades = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentVector.EMPTY);
var seq__39273_40005 = cljs.core.seq(collisions);
var chunk__39274_40006 = null;
var count__39275_40007 = (0);
var i__39276_40008 = (0);
while(true){
if((i__39276_40008 < count__39275_40007)){
var vec__39383_40009 = chunk__39274_40006.cljs$core$IIndexed$_nth$arity$2(null, i__39276_40008);
var ship_tribe_id_40010 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39383_40009,(0),null);
var ship_id_40011 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39383_40009,(1),null);
var base_tribe_id_40012 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39383_40009,(2),null);
var base_id_40013 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39383_40009,(3),null);
var ship_tribe_40015 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_40010], null));
var base_tribe_40016 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),base_tribe_id_40012], null));
var ship_40017 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_40010,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_40011], null));
var base_40018 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),base_tribe_id_40012,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_40013], null));
var same_tribe_QMARK__40019 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ship_tribe_id_40010,base_tribe_id_40012);
var grades_ship_wants_40020 = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_tribe_40015,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"production","production",1781416239),new cljs.core.Keyword(null,"primary","primary",817773892)], null)),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_tribe_40015,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"production","production",1781416239),new cljs.core.Keyword(null,"secondary-1","secondary-1",-2132481754)], null)),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_tribe_40015,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"production","production",1781416239),new cljs.core.Keyword(null,"secondary-2","secondary-2",1648437409)], null))], null);
var grades_base_wants_40021 = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_tribe_40016,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"production","production",1781416239),new cljs.core.Keyword(null,"role","role",-736691072).cljs$core$IFn$_invoke$arity$1(base_40018)], null))], null);
var grades_base_offers_40022 = (function (){var G__39394 = new cljs.core.Keyword(null,"role","role",-736691072).cljs$core$IFn$_invoke$arity$1(base_40018);
var G__39394__$1 = (((G__39394 instanceof cljs.core.Keyword))?G__39394.fqn:null);
switch (G__39394__$1) {
case "primary":
return cljs.core.PersistentVector.EMPTY;

break;
case "secondary-1":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_tribe_40016,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"production","production",1781416239),new cljs.core.Keyword(null,"primary","primary",817773892)], null)),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_tribe_40016,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"production","production",1781416239),new cljs.core.Keyword(null,"surplus-1","surplus-1",1279743574)], null))], null);

break;
case "secondary-2":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_tribe_40016,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"production","production",1781416239),new cljs.core.Keyword(null,"primary","primary",817773892)], null)),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_tribe_40016,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"production","production",1781416239),new cljs.core.Keyword(null,"surplus-2","surplus-2",1249968751)], null))], null);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__39394__$1)].join('')));

}
})();
var seq__39395_40025 = cljs.core.seq(grades_base_wants_40021);
var chunk__39396_40026 = null;
var count__39397_40027 = (0);
var i__39398_40028 = (0);
while(true){
if((i__39398_40028 < count__39397_40027)){
var grade_id_40029 = chunk__39396_40026.cljs$core$IIndexed$_nth$arity$2(null, i__39398_40028);
var amount_40030 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(ship_40017,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_40029], null),(0));
if((amount_40030 > (0))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_trades,cljs.core.conj,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_40010,ship_id_40011,base_tribe_id_40012,base_id_40013,grade_id_40029,amount_40030], null));
} else {
}


var G__40031 = seq__39395_40025;
var G__40032 = chunk__39396_40026;
var G__40033 = count__39397_40027;
var G__40034 = (i__39398_40028 + (1));
seq__39395_40025 = G__40031;
chunk__39396_40026 = G__40032;
count__39397_40027 = G__40033;
i__39398_40028 = G__40034;
continue;
} else {
var temp__5823__auto___40035 = cljs.core.seq(seq__39395_40025);
if(temp__5823__auto___40035){
var seq__39395_40039__$1 = temp__5823__auto___40035;
if(cljs.core.chunked_seq_QMARK_(seq__39395_40039__$1)){
var c__5525__auto___40040 = cljs.core.chunk_first(seq__39395_40039__$1);
var G__40041 = cljs.core.chunk_rest(seq__39395_40039__$1);
var G__40042 = c__5525__auto___40040;
var G__40043 = cljs.core.count(c__5525__auto___40040);
var G__40044 = (0);
seq__39395_40025 = G__40041;
chunk__39396_40026 = G__40042;
count__39397_40027 = G__40043;
i__39398_40028 = G__40044;
continue;
} else {
var grade_id_40045 = cljs.core.first(seq__39395_40039__$1);
var amount_40046 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(ship_40017,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_40045], null),(0));
if((amount_40046 > (0))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_trades,cljs.core.conj,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_40010,ship_id_40011,base_tribe_id_40012,base_id_40013,grade_id_40045,amount_40046], null));
} else {
}


var G__40047 = cljs.core.next(seq__39395_40039__$1);
var G__40048 = null;
var G__40049 = (0);
var G__40050 = (0);
seq__39395_40025 = G__40047;
chunk__39396_40026 = G__40048;
count__39397_40027 = G__40049;
i__39398_40028 = G__40050;
continue;
}
} else {
}
}
break;
}

var seq__39408_40051 = cljs.core.seq(grades_base_offers_40022);
var chunk__39409_40052 = null;
var count__39410_40053 = (0);
var i__39411_40054 = (0);
while(true){
if((i__39411_40054 < count__39410_40053)){
var grade_id_40055 = chunk__39409_40052.cljs$core$IIndexed$_nth$arity$2(null, i__39411_40054);
var amount_40056 = (function (){var x__5090__auto__ = (16);
var y__5091__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(base_40018,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_40055], null),(0));
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})();
if(cljs.core.truth_((function (){var and__5000__auto__ = (amount_40056 > (0));
if(and__5000__auto__){
return cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([grade_id_40055]),grades_ship_wants_40020);
} else {
return and__5000__auto__;
}
})())){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_trades,cljs.core.conj,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_40010,ship_id_40011,base_tribe_id_40012,base_id_40013,grade_id_40055,(- amount_40056)], null));
} else {
}


var G__40057 = seq__39408_40051;
var G__40058 = chunk__39409_40052;
var G__40059 = count__39410_40053;
var G__40060 = (i__39411_40054 + (1));
seq__39408_40051 = G__40057;
chunk__39409_40052 = G__40058;
count__39410_40053 = G__40059;
i__39411_40054 = G__40060;
continue;
} else {
var temp__5823__auto___40061 = cljs.core.seq(seq__39408_40051);
if(temp__5823__auto___40061){
var seq__39408_40062__$1 = temp__5823__auto___40061;
if(cljs.core.chunked_seq_QMARK_(seq__39408_40062__$1)){
var c__5525__auto___40063 = cljs.core.chunk_first(seq__39408_40062__$1);
var G__40064 = cljs.core.chunk_rest(seq__39408_40062__$1);
var G__40065 = c__5525__auto___40063;
var G__40066 = cljs.core.count(c__5525__auto___40063);
var G__40067 = (0);
seq__39408_40051 = G__40064;
chunk__39409_40052 = G__40065;
count__39410_40053 = G__40066;
i__39411_40054 = G__40067;
continue;
} else {
var grade_id_40068 = cljs.core.first(seq__39408_40062__$1);
var amount_40069 = (function (){var x__5090__auto__ = (16);
var y__5091__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(base_40018,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_40068], null),(0));
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})();
if(cljs.core.truth_((function (){var and__5000__auto__ = (amount_40069 > (0));
if(and__5000__auto__){
return cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([grade_id_40068]),grades_ship_wants_40020);
} else {
return and__5000__auto__;
}
})())){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_trades,cljs.core.conj,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_40010,ship_id_40011,base_tribe_id_40012,base_id_40013,grade_id_40068,(- amount_40069)], null));
} else {
}


var G__40071 = cljs.core.next(seq__39408_40062__$1);
var G__40072 = null;
var G__40073 = (0);
var G__40074 = (0);
seq__39408_40051 = G__40071;
chunk__39409_40052 = G__40072;
count__39410_40053 = G__40073;
i__39411_40054 = G__40074;
continue;
}
} else {
}
}
break;
}


var G__40075 = seq__39273_40005;
var G__40076 = chunk__39274_40006;
var G__40077 = count__39275_40007;
var G__40078 = (i__39276_40008 + (1));
seq__39273_40005 = G__40075;
chunk__39274_40006 = G__40076;
count__39275_40007 = G__40077;
i__39276_40008 = G__40078;
continue;
} else {
var temp__5823__auto___40081 = cljs.core.seq(seq__39273_40005);
if(temp__5823__auto___40081){
var seq__39273_40083__$1 = temp__5823__auto___40081;
if(cljs.core.chunked_seq_QMARK_(seq__39273_40083__$1)){
var c__5525__auto___40086 = cljs.core.chunk_first(seq__39273_40083__$1);
var G__40087 = cljs.core.chunk_rest(seq__39273_40083__$1);
var G__40088 = c__5525__auto___40086;
var G__40089 = cljs.core.count(c__5525__auto___40086);
var G__40090 = (0);
seq__39273_40005 = G__40087;
chunk__39274_40006 = G__40088;
count__39275_40007 = G__40089;
i__39276_40008 = G__40090;
continue;
} else {
var vec__39438_40091 = cljs.core.first(seq__39273_40083__$1);
var ship_tribe_id_40092 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39438_40091,(0),null);
var ship_id_40093 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39438_40091,(1),null);
var base_tribe_id_40094 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39438_40091,(2),null);
var base_id_40095 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39438_40091,(3),null);
var ship_tribe_40099 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_40092], null));
var base_tribe_40100 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),base_tribe_id_40094], null));
var ship_40101 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_40092,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_40093], null));
var base_40102 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),base_tribe_id_40094,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_40095], null));
var same_tribe_QMARK__40103 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ship_tribe_id_40092,base_tribe_id_40094);
var grades_ship_wants_40104 = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_tribe_40099,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"production","production",1781416239),new cljs.core.Keyword(null,"primary","primary",817773892)], null)),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_tribe_40099,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"production","production",1781416239),new cljs.core.Keyword(null,"secondary-1","secondary-1",-2132481754)], null)),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_tribe_40099,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"production","production",1781416239),new cljs.core.Keyword(null,"secondary-2","secondary-2",1648437409)], null))], null);
var grades_base_wants_40105 = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_tribe_40100,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"production","production",1781416239),new cljs.core.Keyword(null,"role","role",-736691072).cljs$core$IFn$_invoke$arity$1(base_40102)], null))], null);
var grades_base_offers_40106 = (function (){var G__39450 = new cljs.core.Keyword(null,"role","role",-736691072).cljs$core$IFn$_invoke$arity$1(base_40102);
var G__39450__$1 = (((G__39450 instanceof cljs.core.Keyword))?G__39450.fqn:null);
switch (G__39450__$1) {
case "primary":
return cljs.core.PersistentVector.EMPTY;

break;
case "secondary-1":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_tribe_40100,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"production","production",1781416239),new cljs.core.Keyword(null,"primary","primary",817773892)], null)),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_tribe_40100,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"production","production",1781416239),new cljs.core.Keyword(null,"surplus-1","surplus-1",1279743574)], null))], null);

break;
case "secondary-2":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_tribe_40100,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"production","production",1781416239),new cljs.core.Keyword(null,"primary","primary",817773892)], null)),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_tribe_40100,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"production","production",1781416239),new cljs.core.Keyword(null,"surplus-2","surplus-2",1249968751)], null))], null);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__39450__$1)].join('')));

}
})();
var seq__39451_40108 = cljs.core.seq(grades_base_wants_40105);
var chunk__39452_40109 = null;
var count__39453_40110 = (0);
var i__39454_40111 = (0);
while(true){
if((i__39454_40111 < count__39453_40110)){
var grade_id_40112 = chunk__39452_40109.cljs$core$IIndexed$_nth$arity$2(null, i__39454_40111);
var amount_40113 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(ship_40101,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_40112], null),(0));
if((amount_40113 > (0))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_trades,cljs.core.conj,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_40092,ship_id_40093,base_tribe_id_40094,base_id_40095,grade_id_40112,amount_40113], null));
} else {
}


var G__40114 = seq__39451_40108;
var G__40115 = chunk__39452_40109;
var G__40116 = count__39453_40110;
var G__40117 = (i__39454_40111 + (1));
seq__39451_40108 = G__40114;
chunk__39452_40109 = G__40115;
count__39453_40110 = G__40116;
i__39454_40111 = G__40117;
continue;
} else {
var temp__5823__auto___40118__$1 = cljs.core.seq(seq__39451_40108);
if(temp__5823__auto___40118__$1){
var seq__39451_40119__$1 = temp__5823__auto___40118__$1;
if(cljs.core.chunked_seq_QMARK_(seq__39451_40119__$1)){
var c__5525__auto___40120 = cljs.core.chunk_first(seq__39451_40119__$1);
var G__40121 = cljs.core.chunk_rest(seq__39451_40119__$1);
var G__40122 = c__5525__auto___40120;
var G__40123 = cljs.core.count(c__5525__auto___40120);
var G__40124 = (0);
seq__39451_40108 = G__40121;
chunk__39452_40109 = G__40122;
count__39453_40110 = G__40123;
i__39454_40111 = G__40124;
continue;
} else {
var grade_id_40128 = cljs.core.first(seq__39451_40119__$1);
var amount_40129 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(ship_40101,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_40128], null),(0));
if((amount_40129 > (0))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_trades,cljs.core.conj,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_40092,ship_id_40093,base_tribe_id_40094,base_id_40095,grade_id_40128,amount_40129], null));
} else {
}


var G__40133 = cljs.core.next(seq__39451_40119__$1);
var G__40134 = null;
var G__40135 = (0);
var G__40136 = (0);
seq__39451_40108 = G__40133;
chunk__39452_40109 = G__40134;
count__39453_40110 = G__40135;
i__39454_40111 = G__40136;
continue;
}
} else {
}
}
break;
}

var seq__39478_40137 = cljs.core.seq(grades_base_offers_40106);
var chunk__39479_40138 = null;
var count__39480_40139 = (0);
var i__39481_40140 = (0);
while(true){
if((i__39481_40140 < count__39480_40139)){
var grade_id_40156 = chunk__39479_40138.cljs$core$IIndexed$_nth$arity$2(null, i__39481_40140);
var amount_40157 = (function (){var x__5090__auto__ = (16);
var y__5091__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(base_40102,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_40156], null),(0));
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})();
if(cljs.core.truth_((function (){var and__5000__auto__ = (amount_40157 > (0));
if(and__5000__auto__){
return cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([grade_id_40156]),grades_ship_wants_40104);
} else {
return and__5000__auto__;
}
})())){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_trades,cljs.core.conj,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_40092,ship_id_40093,base_tribe_id_40094,base_id_40095,grade_id_40156,(- amount_40157)], null));
} else {
}


var G__40161 = seq__39478_40137;
var G__40162 = chunk__39479_40138;
var G__40163 = count__39480_40139;
var G__40164 = (i__39481_40140 + (1));
seq__39478_40137 = G__40161;
chunk__39479_40138 = G__40162;
count__39480_40139 = G__40163;
i__39481_40140 = G__40164;
continue;
} else {
var temp__5823__auto___40165__$1 = cljs.core.seq(seq__39478_40137);
if(temp__5823__auto___40165__$1){
var seq__39478_40166__$1 = temp__5823__auto___40165__$1;
if(cljs.core.chunked_seq_QMARK_(seq__39478_40166__$1)){
var c__5525__auto___40167 = cljs.core.chunk_first(seq__39478_40166__$1);
var G__40168 = cljs.core.chunk_rest(seq__39478_40166__$1);
var G__40169 = c__5525__auto___40167;
var G__40170 = cljs.core.count(c__5525__auto___40167);
var G__40171 = (0);
seq__39478_40137 = G__40168;
chunk__39479_40138 = G__40169;
count__39480_40139 = G__40170;
i__39481_40140 = G__40171;
continue;
} else {
var grade_id_40172 = cljs.core.first(seq__39478_40166__$1);
var amount_40173 = (function (){var x__5090__auto__ = (16);
var y__5091__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(base_40102,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_40172], null),(0));
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})();
if(cljs.core.truth_((function (){var and__5000__auto__ = (amount_40173 > (0));
if(and__5000__auto__){
return cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([grade_id_40172]),grades_ship_wants_40104);
} else {
return and__5000__auto__;
}
})())){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_trades,cljs.core.conj,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [ship_tribe_id_40092,ship_id_40093,base_tribe_id_40094,base_id_40095,grade_id_40172,(- amount_40173)], null));
} else {
}


var G__40174 = cljs.core.next(seq__39478_40166__$1);
var G__40175 = null;
var G__40176 = (0);
var G__40177 = (0);
seq__39478_40137 = G__40174;
chunk__39479_40138 = G__40175;
count__39480_40139 = G__40176;
i__39481_40140 = G__40177;
continue;
}
} else {
}
}
break;
}


var G__40178 = cljs.core.next(seq__39273_40083__$1);
var G__40179 = null;
var G__40180 = (0);
var G__40181 = (0);
seq__39273_40005 = G__40178;
chunk__39274_40006 = G__40179;
count__39275_40007 = G__40180;
i__39276_40008 = G__40181;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(_BANG_trades);
});
game.features.auto_trading.auto_trading = (function game$features$auto_trading$auto_trading(universe,t){
var _BANG_universe = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(universe);
var collisions = game.features.auto_trading.ship_base_collisions(universe);
var trades = game.features.auto_trading.ship_base_trades(collisions,universe);
var seq__39502_40182 = cljs.core.seq(trades);
var chunk__39503_40183 = null;
var count__39504_40184 = (0);
var i__39505_40185 = (0);
while(true){
if((i__39505_40185 < count__39504_40184)){
var vec__39528_40186 = chunk__39503_40183.cljs$core$IIndexed$_nth$arity$2(null, i__39505_40185);
var ship_tribe_id_40188 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39528_40186,(0),null);
var ship_id_40189 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39528_40186,(1),null);
var base_tribe_id_40190 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39528_40186,(2),null);
var base_id_40191 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39528_40186,(3),null);
var grade_id_40192 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39528_40186,(4),null);
var amount_40193 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39528_40186,(5),null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.update_in,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_40188,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_40189,new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_40192], null),((function (seq__39502_40182,chunk__39503_40183,count__39504_40184,i__39505_40185,vec__39528_40186,ship_tribe_id_40188,ship_id_40189,base_tribe_id_40190,base_id_40191,grade_id_40192,amount_40193,_BANG_universe,collisions,trades){
return (function (p1__39500_SHARP_){
return ((function (){var or__5002__auto__ = p1__39500_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})() - amount_40193);
});})(seq__39502_40182,chunk__39503_40183,count__39504_40184,i__39505_40185,vec__39528_40186,ship_tribe_id_40188,ship_id_40189,base_tribe_id_40190,base_id_40191,grade_id_40192,amount_40193,_BANG_universe,collisions,trades))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.update_in,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),base_tribe_id_40190,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_40191,new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_40192], null),((function (seq__39502_40182,chunk__39503_40183,count__39504_40184,i__39505_40185,vec__39528_40186,ship_tribe_id_40188,ship_id_40189,base_tribe_id_40190,base_id_40191,grade_id_40192,amount_40193,_BANG_universe,collisions,trades){
return (function (p1__39501_SHARP_){
return ((function (){var or__5002__auto__ = p1__39501_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})() + amount_40193);
});})(seq__39502_40182,chunk__39503_40183,count__39504_40184,i__39505_40185,vec__39528_40186,ship_tribe_id_40188,ship_id_40189,base_tribe_id_40190,base_id_40191,grade_id_40192,amount_40193,_BANG_universe,collisions,trades))
);


var G__40201 = seq__39502_40182;
var G__40202 = chunk__39503_40183;
var G__40203 = count__39504_40184;
var G__40204 = (i__39505_40185 + (1));
seq__39502_40182 = G__40201;
chunk__39503_40183 = G__40202;
count__39504_40184 = G__40203;
i__39505_40185 = G__40204;
continue;
} else {
var temp__5823__auto___40205 = cljs.core.seq(seq__39502_40182);
if(temp__5823__auto___40205){
var seq__39502_40206__$1 = temp__5823__auto___40205;
if(cljs.core.chunked_seq_QMARK_(seq__39502_40206__$1)){
var c__5525__auto___40207 = cljs.core.chunk_first(seq__39502_40206__$1);
var G__40208 = cljs.core.chunk_rest(seq__39502_40206__$1);
var G__40209 = c__5525__auto___40207;
var G__40210 = cljs.core.count(c__5525__auto___40207);
var G__40211 = (0);
seq__39502_40182 = G__40208;
chunk__39503_40183 = G__40209;
count__39504_40184 = G__40210;
i__39505_40185 = G__40211;
continue;
} else {
var vec__39539_40212 = cljs.core.first(seq__39502_40206__$1);
var ship_tribe_id_40213 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39539_40212,(0),null);
var ship_id_40214 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39539_40212,(1),null);
var base_tribe_id_40215 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39539_40212,(2),null);
var base_id_40216 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39539_40212,(3),null);
var grade_id_40217 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39539_40212,(4),null);
var amount_40218 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39539_40212,(5),null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.update_in,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),ship_tribe_id_40213,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_40214,new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_40217], null),((function (seq__39502_40182,chunk__39503_40183,count__39504_40184,i__39505_40185,vec__39539_40212,ship_tribe_id_40213,ship_id_40214,base_tribe_id_40215,base_id_40216,grade_id_40217,amount_40218,seq__39502_40206__$1,temp__5823__auto___40205,_BANG_universe,collisions,trades){
return (function (p1__39500_SHARP_){
return ((function (){var or__5002__auto__ = p1__39500_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})() - amount_40218);
});})(seq__39502_40182,chunk__39503_40183,count__39504_40184,i__39505_40185,vec__39539_40212,ship_tribe_id_40213,ship_id_40214,base_tribe_id_40215,base_id_40216,grade_id_40217,amount_40218,seq__39502_40206__$1,temp__5823__auto___40205,_BANG_universe,collisions,trades))
);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.update_in,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),base_tribe_id_40215,new cljs.core.Keyword(null,"bases","bases",-1036892420),base_id_40216,new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_40217], null),((function (seq__39502_40182,chunk__39503_40183,count__39504_40184,i__39505_40185,vec__39539_40212,ship_tribe_id_40213,ship_id_40214,base_tribe_id_40215,base_id_40216,grade_id_40217,amount_40218,seq__39502_40206__$1,temp__5823__auto___40205,_BANG_universe,collisions,trades){
return (function (p1__39501_SHARP_){
return ((function (){var or__5002__auto__ = p1__39501_SHARP_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})() + amount_40218);
});})(seq__39502_40182,chunk__39503_40183,count__39504_40184,i__39505_40185,vec__39539_40212,ship_tribe_id_40213,ship_id_40214,base_tribe_id_40215,base_id_40216,grade_id_40217,amount_40218,seq__39502_40206__$1,temp__5823__auto___40205,_BANG_universe,collisions,trades))
);


var G__40219 = cljs.core.next(seq__39502_40206__$1);
var G__40220 = null;
var G__40221 = (0);
var G__40222 = (0);
seq__39502_40182 = G__40219;
chunk__39503_40183 = G__40220;
count__39504_40184 = G__40221;
i__39505_40185 = G__40222;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(_BANG_universe);
});

//# sourceMappingURL=game.features.auto_trading.js.map
