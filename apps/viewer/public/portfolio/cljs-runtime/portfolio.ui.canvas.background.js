goog.provide('portfolio.ui.canvas.background');
portfolio.ui.canvas.background.default_options = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"light-mode","light-mode",-1650913509),new cljs.core.Keyword(null,"title","title",636505583),"Light (.light-mode)",new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword("background","background-color","background/background-color",1902638780),"#fff",new cljs.core.Keyword("background","document-class","background/document-class",-2052010975),"light-mode",new cljs.core.Keyword("background","body-class","background/body-class",181741863),"light-mode"], null)], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"dark-mode","dark-mode",491620517),new cljs.core.Keyword(null,"title","title",636505583),"Dark (.dark-mode)",new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword("background","background-color","background/background-color",1902638780),"#111111",new cljs.core.Keyword("background","document-class","background/document-class",-2052010975),"dark-mode",new cljs.core.Keyword("background","body-class","background/body-class",181741863),"dark-mode"], null)], null)], null);
portfolio.ui.canvas.background.prepare_canvas = (function portfolio$ui$canvas$background$prepare_canvas(data,el,p__46193){
var map__46194 = p__46193;
var map__46194__$1 = cljs.core.__destructure_map(map__46194);
var background_color = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46194__$1,new cljs.core.Keyword("background","background-color","background/background-color",1902638780));
var body_class = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46194__$1,new cljs.core.Keyword("background","body-class","background/body-class",181741863));
var document_class = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46194__$1,new cljs.core.Keyword("background","document-class","background/document-class",-2052010975));
var document_data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46194__$1,new cljs.core.Keyword("background","document-data","background/document-data",-1861116962));
(portfolio.ui.components.canvas.get_iframe(el).style.backgroundColor = background_color);

var body = portfolio.ui.components.canvas.get_iframe_body(el);
var seq__46206 = cljs.core.seq(new cljs.core.Keyword(null,"options","options",99638489).cljs$core$IFn$_invoke$arity$1(data));
var chunk__46207 = null;
var count__46208 = (0);
var i__46209 = (0);
while(true){
if((i__46209 < count__46208)){
var map__46426 = chunk__46207.cljs$core$IIndexed$_nth$arity$2(null, i__46209);
var map__46426__$1 = cljs.core.__destructure_map(map__46426);
var value = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46426__$1,new cljs.core.Keyword(null,"value","value",305978217));
if(cljs.core.empty_QMARK_(new cljs.core.Keyword("background","body-class","background/body-class",181741863).cljs$core$IFn$_invoke$arity$1(value))){
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(body_class,new cljs.core.Keyword("background","body-class","background/body-class",181741863).cljs$core$IFn$_invoke$arity$1(value))){
body.classList.add(new cljs.core.Keyword("background","body-class","background/body-class",181741863).cljs$core$IFn$_invoke$arity$1(value));
} else {
body.classList.remove(new cljs.core.Keyword("background","body-class","background/body-class",181741863).cljs$core$IFn$_invoke$arity$1(value));
}
}

if(cljs.core.empty_QMARK_(new cljs.core.Keyword("background","document-class","background/document-class",-2052010975).cljs$core$IFn$_invoke$arity$1(value))){
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(document_class,new cljs.core.Keyword("background","document-class","background/document-class",-2052010975).cljs$core$IFn$_invoke$arity$1(value))){
body.parentNode.classList.add(new cljs.core.Keyword("background","document-class","background/document-class",-2052010975).cljs$core$IFn$_invoke$arity$1(value));
} else {
body.parentNode.classList.remove(new cljs.core.Keyword("background","document-class","background/document-class",-2052010975).cljs$core$IFn$_invoke$arity$1(value));
}
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("background","document-data","background/document-data",-1861116962).cljs$core$IFn$_invoke$arity$1(value),document_data)){
var seq__46428_46590 = cljs.core.seq(new cljs.core.Keyword("background","document-data","background/document-data",-1861116962).cljs$core$IFn$_invoke$arity$1(value));
var chunk__46429_46591 = null;
var count__46430_46592 = (0);
var i__46431_46593 = (0);
while(true){
if((i__46431_46593 < count__46430_46592)){
var vec__46444_46594 = chunk__46429_46591.cljs$core$IIndexed$_nth$arity$2(null, i__46431_46593);
var k_46595 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46444_46594,(0),null);
var v_46596 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46444_46594,(1),null);
body.parentNode.setAttribute(["data-",cljs.core.name(k_46595)].join(''),cljs.core.str.cljs$core$IFn$_invoke$arity$1(v_46596));


var G__46600 = seq__46428_46590;
var G__46601 = chunk__46429_46591;
var G__46602 = count__46430_46592;
var G__46603 = (i__46431_46593 + (1));
seq__46428_46590 = G__46600;
chunk__46429_46591 = G__46601;
count__46430_46592 = G__46602;
i__46431_46593 = G__46603;
continue;
} else {
var temp__5823__auto___46604 = cljs.core.seq(seq__46428_46590);
if(temp__5823__auto___46604){
var seq__46428_46605__$1 = temp__5823__auto___46604;
if(cljs.core.chunked_seq_QMARK_(seq__46428_46605__$1)){
var c__5525__auto___46606 = cljs.core.chunk_first(seq__46428_46605__$1);
var G__46607 = cljs.core.chunk_rest(seq__46428_46605__$1);
var G__46608 = c__5525__auto___46606;
var G__46609 = cljs.core.count(c__5525__auto___46606);
var G__46610 = (0);
seq__46428_46590 = G__46607;
chunk__46429_46591 = G__46608;
count__46430_46592 = G__46609;
i__46431_46593 = G__46610;
continue;
} else {
var vec__46455_46611 = cljs.core.first(seq__46428_46605__$1);
var k_46612 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46455_46611,(0),null);
var v_46613 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46455_46611,(1),null);
body.parentNode.setAttribute(["data-",cljs.core.name(k_46612)].join(''),cljs.core.str.cljs$core$IFn$_invoke$arity$1(v_46613));


var G__46614 = cljs.core.next(seq__46428_46605__$1);
var G__46615 = null;
var G__46616 = (0);
var G__46617 = (0);
seq__46428_46590 = G__46614;
chunk__46429_46591 = G__46615;
count__46430_46592 = G__46616;
i__46431_46593 = G__46617;
continue;
}
} else {
}
}
break;
}
} else {
var seq__46459_46618 = cljs.core.seq(cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc,new cljs.core.Keyword("background","document-data","background/document-data",-1861116962).cljs$core$IFn$_invoke$arity$1(value),cljs.core.keys(document_data)));
var chunk__46460_46619 = null;
var count__46461_46620 = (0);
var i__46462_46621 = (0);
while(true){
if((i__46462_46621 < count__46461_46620)){
var vec__46481_46622 = chunk__46460_46619.cljs$core$IIndexed$_nth$arity$2(null, i__46462_46621);
var k_46623 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46481_46622,(0),null);
var v_46624 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46481_46622,(1),null);
body.parentNode.removeAttribute(["data-",cljs.core.name(k_46623)].join(''));


var G__46626 = seq__46459_46618;
var G__46627 = chunk__46460_46619;
var G__46628 = count__46461_46620;
var G__46629 = (i__46462_46621 + (1));
seq__46459_46618 = G__46626;
chunk__46460_46619 = G__46627;
count__46461_46620 = G__46628;
i__46462_46621 = G__46629;
continue;
} else {
var temp__5823__auto___46630 = cljs.core.seq(seq__46459_46618);
if(temp__5823__auto___46630){
var seq__46459_46631__$1 = temp__5823__auto___46630;
if(cljs.core.chunked_seq_QMARK_(seq__46459_46631__$1)){
var c__5525__auto___46633 = cljs.core.chunk_first(seq__46459_46631__$1);
var G__46634 = cljs.core.chunk_rest(seq__46459_46631__$1);
var G__46635 = c__5525__auto___46633;
var G__46636 = cljs.core.count(c__5525__auto___46633);
var G__46637 = (0);
seq__46459_46618 = G__46634;
chunk__46460_46619 = G__46635;
count__46461_46620 = G__46636;
i__46462_46621 = G__46637;
continue;
} else {
var vec__46491_46638 = cljs.core.first(seq__46459_46631__$1);
var k_46639 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46491_46638,(0),null);
var v_46640 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46491_46638,(1),null);
body.parentNode.removeAttribute(["data-",cljs.core.name(k_46639)].join(''));


var G__46641 = cljs.core.next(seq__46459_46631__$1);
var G__46642 = null;
var G__46643 = (0);
var G__46644 = (0);
seq__46459_46618 = G__46641;
chunk__46460_46619 = G__46642;
count__46461_46620 = G__46643;
i__46462_46621 = G__46644;
continue;
}
} else {
}
}
break;
}
}


var G__46645 = seq__46206;
var G__46646 = chunk__46207;
var G__46647 = count__46208;
var G__46648 = (i__46209 + (1));
seq__46206 = G__46645;
chunk__46207 = G__46646;
count__46208 = G__46647;
i__46209 = G__46648;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__46206);
if(temp__5823__auto__){
var seq__46206__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__46206__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__46206__$1);
var G__46649 = cljs.core.chunk_rest(seq__46206__$1);
var G__46650 = c__5525__auto__;
var G__46651 = cljs.core.count(c__5525__auto__);
var G__46652 = (0);
seq__46206 = G__46649;
chunk__46207 = G__46650;
count__46208 = G__46651;
i__46209 = G__46652;
continue;
} else {
var map__46499 = cljs.core.first(seq__46206__$1);
var map__46499__$1 = cljs.core.__destructure_map(map__46499);
var value = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46499__$1,new cljs.core.Keyword(null,"value","value",305978217));
if(cljs.core.empty_QMARK_(new cljs.core.Keyword("background","body-class","background/body-class",181741863).cljs$core$IFn$_invoke$arity$1(value))){
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(body_class,new cljs.core.Keyword("background","body-class","background/body-class",181741863).cljs$core$IFn$_invoke$arity$1(value))){
body.classList.add(new cljs.core.Keyword("background","body-class","background/body-class",181741863).cljs$core$IFn$_invoke$arity$1(value));
} else {
body.classList.remove(new cljs.core.Keyword("background","body-class","background/body-class",181741863).cljs$core$IFn$_invoke$arity$1(value));
}
}

if(cljs.core.empty_QMARK_(new cljs.core.Keyword("background","document-class","background/document-class",-2052010975).cljs$core$IFn$_invoke$arity$1(value))){
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(document_class,new cljs.core.Keyword("background","document-class","background/document-class",-2052010975).cljs$core$IFn$_invoke$arity$1(value))){
body.parentNode.classList.add(new cljs.core.Keyword("background","document-class","background/document-class",-2052010975).cljs$core$IFn$_invoke$arity$1(value));
} else {
body.parentNode.classList.remove(new cljs.core.Keyword("background","document-class","background/document-class",-2052010975).cljs$core$IFn$_invoke$arity$1(value));
}
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("background","document-data","background/document-data",-1861116962).cljs$core$IFn$_invoke$arity$1(value),document_data)){
var seq__46501_46653 = cljs.core.seq(new cljs.core.Keyword("background","document-data","background/document-data",-1861116962).cljs$core$IFn$_invoke$arity$1(value));
var chunk__46502_46654 = null;
var count__46503_46655 = (0);
var i__46504_46656 = (0);
while(true){
if((i__46504_46656 < count__46503_46655)){
var vec__46517_46657 = chunk__46502_46654.cljs$core$IIndexed$_nth$arity$2(null, i__46504_46656);
var k_46658 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46517_46657,(0),null);
var v_46659 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46517_46657,(1),null);
body.parentNode.setAttribute(["data-",cljs.core.name(k_46658)].join(''),cljs.core.str.cljs$core$IFn$_invoke$arity$1(v_46659));


var G__46660 = seq__46501_46653;
var G__46661 = chunk__46502_46654;
var G__46662 = count__46503_46655;
var G__46663 = (i__46504_46656 + (1));
seq__46501_46653 = G__46660;
chunk__46502_46654 = G__46661;
count__46503_46655 = G__46662;
i__46504_46656 = G__46663;
continue;
} else {
var temp__5823__auto___46664__$1 = cljs.core.seq(seq__46501_46653);
if(temp__5823__auto___46664__$1){
var seq__46501_46665__$1 = temp__5823__auto___46664__$1;
if(cljs.core.chunked_seq_QMARK_(seq__46501_46665__$1)){
var c__5525__auto___46666 = cljs.core.chunk_first(seq__46501_46665__$1);
var G__46667 = cljs.core.chunk_rest(seq__46501_46665__$1);
var G__46668 = c__5525__auto___46666;
var G__46669 = cljs.core.count(c__5525__auto___46666);
var G__46670 = (0);
seq__46501_46653 = G__46667;
chunk__46502_46654 = G__46668;
count__46503_46655 = G__46669;
i__46504_46656 = G__46670;
continue;
} else {
var vec__46526_46671 = cljs.core.first(seq__46501_46665__$1);
var k_46672 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46526_46671,(0),null);
var v_46673 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46526_46671,(1),null);
body.parentNode.setAttribute(["data-",cljs.core.name(k_46672)].join(''),cljs.core.str.cljs$core$IFn$_invoke$arity$1(v_46673));


var G__46674 = cljs.core.next(seq__46501_46665__$1);
var G__46675 = null;
var G__46676 = (0);
var G__46677 = (0);
seq__46501_46653 = G__46674;
chunk__46502_46654 = G__46675;
count__46503_46655 = G__46676;
i__46504_46656 = G__46677;
continue;
}
} else {
}
}
break;
}
} else {
var seq__46529_46678 = cljs.core.seq(cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc,new cljs.core.Keyword("background","document-data","background/document-data",-1861116962).cljs$core$IFn$_invoke$arity$1(value),cljs.core.keys(document_data)));
var chunk__46530_46679 = null;
var count__46531_46680 = (0);
var i__46532_46681 = (0);
while(true){
if((i__46532_46681 < count__46531_46680)){
var vec__46563_46682 = chunk__46530_46679.cljs$core$IIndexed$_nth$arity$2(null, i__46532_46681);
var k_46683 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46563_46682,(0),null);
var v_46684 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46563_46682,(1),null);
body.parentNode.removeAttribute(["data-",cljs.core.name(k_46683)].join(''));


var G__46685 = seq__46529_46678;
var G__46686 = chunk__46530_46679;
var G__46687 = count__46531_46680;
var G__46688 = (i__46532_46681 + (1));
seq__46529_46678 = G__46685;
chunk__46530_46679 = G__46686;
count__46531_46680 = G__46687;
i__46532_46681 = G__46688;
continue;
} else {
var temp__5823__auto___46689__$1 = cljs.core.seq(seq__46529_46678);
if(temp__5823__auto___46689__$1){
var seq__46529_46690__$1 = temp__5823__auto___46689__$1;
if(cljs.core.chunked_seq_QMARK_(seq__46529_46690__$1)){
var c__5525__auto___46691 = cljs.core.chunk_first(seq__46529_46690__$1);
var G__46692 = cljs.core.chunk_rest(seq__46529_46690__$1);
var G__46693 = c__5525__auto___46691;
var G__46694 = cljs.core.count(c__5525__auto___46691);
var G__46695 = (0);
seq__46529_46678 = G__46692;
chunk__46530_46679 = G__46693;
count__46531_46680 = G__46694;
i__46532_46681 = G__46695;
continue;
} else {
var vec__46580_46696 = cljs.core.first(seq__46529_46690__$1);
var k_46697 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46580_46696,(0),null);
var v_46698 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46580_46696,(1),null);
body.parentNode.removeAttribute(["data-",cljs.core.name(k_46697)].join(''));


var G__46699 = cljs.core.next(seq__46529_46690__$1);
var G__46700 = null;
var G__46701 = (0);
var G__46702 = (0);
seq__46529_46678 = G__46699;
chunk__46530_46679 = G__46700;
count__46531_46680 = G__46701;
i__46532_46681 = G__46702;
continue;
}
} else {
}
}
break;
}
}


var G__46703 = cljs.core.next(seq__46206__$1);
var G__46704 = null;
var G__46705 = (0);
var G__46706 = (0);
seq__46206 = G__46703;
chunk__46207 = G__46704;
count__46208 = G__46705;
i__46209 = G__46706;
continue;
}
} else {
return null;
}
}
break;
}
});
portfolio.ui.canvas.background.create_background_tool = (function portfolio$ui$canvas$background$create_background_tool(config){
var options = (function (){var or__5002__auto__ = new cljs.core.Keyword("background","options","background/options",1180140427).cljs$core$IFn$_invoke$arity$1(config);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return portfolio.ui.canvas.background.default_options;
}
})();
return portfolio.ui.canvas.addons.create_toolbar_menu_button(new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword("canvas","background","canvas/background",-533817437),new cljs.core.Keyword(null,"persist?","persist?",-1772568760),true,new cljs.core.Keyword(null,"persist-key","persist-key",892698184),cljs.core.hash(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("background","options","background/options",1180140427).cljs$core$IFn$_invoke$arity$1(config),new cljs.core.Keyword("background","default-option-id","background/default-option-id",-1599012737).cljs$core$IFn$_invoke$arity$1(config)], null)),new cljs.core.Keyword(null,"title","title",636505583),"Background",new cljs.core.Keyword(null,"icon","icon",1679606541),(function (){
phosphor.icons.load_icon_BANG_(new cljs.core.Keyword("phosphor.regular","palette","phosphor.regular/palette",-491808122),new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"xmlns","xmlns",-1862095571),"http://www.w3.org/2000/svg",new cljs.core.Keyword(null,"viewBox","viewBox",-469489477),"0 0 256 256"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rect","rect",-108902628),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"width","width",-384071477),"256",new cljs.core.Keyword(null,"height","height",1025178622),"256",new cljs.core.Keyword(null,"fill","fill",883462889),"none"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"d","d",1972142424),"M128,192a24,24,0,0,1,24-24h46.21a24,24,0,0,0,23.4-18.65A96.48,96.48,0,0,0,224,127.17c-.45-52.82-44.16-95.7-97-95.17a96,96,0,0,0-95,96c0,41.81,26.73,73.44,64,86.61A24,24,0,0,0,128,192Z",new cljs.core.Keyword(null,"fill","fill",883462889),"none",new cljs.core.Keyword(null,"stroke","stroke",1741823555),"currentColor",new cljs.core.Keyword(null,"stroke-linecap","stroke-linecap",-1201103248),"round",new cljs.core.Keyword(null,"stroke-linejoin","stroke-linejoin",-1810816406),"round",new cljs.core.Keyword(null,"stroke-width","stroke-width",716836435),"16"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"circle","circle",1903212362),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"cx","cx",1272694324),"128",new cljs.core.Keyword(null,"cy","cy",755331060),"76",new cljs.core.Keyword(null,"r","r",-471384190),"12"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"circle","circle",1903212362),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"cx","cx",1272694324),"84",new cljs.core.Keyword(null,"cy","cy",755331060),"100",new cljs.core.Keyword(null,"r","r",-471384190),"12"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"circle","circle",1903212362),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"cx","cx",1272694324),"84",new cljs.core.Keyword(null,"cy","cy",755331060),"156",new cljs.core.Keyword(null,"r","r",-471384190),"12"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"circle","circle",1903212362),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"cx","cx",1272694324),"172",new cljs.core.Keyword(null,"cy","cy",755331060),"100",new cljs.core.Keyword(null,"r","r",-471384190),"12"], null)], null)], null));

return new cljs.core.Keyword("phosphor.regular","palette","phosphor.regular/palette",-491808122);
})()
,new cljs.core.Keyword(null,"options","options",99638489),(function (){var or__5002__auto__ = new cljs.core.Keyword("background","options","background/options",1180140427).cljs$core$IFn$_invoke$arity$1(config);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return options;
}
})(),new cljs.core.Keyword(null,"default-value","default-value",232220170),new cljs.core.Keyword(null,"value","value",305978217).cljs$core$IFn$_invoke$arity$1(cljs.core.first((function (){var or__5002__auto__ = (function (){var temp__5823__auto__ = new cljs.core.Keyword("background","default-option-id","background/default-option-id",-1599012737).cljs$core$IFn$_invoke$arity$1(config);
if(cljs.core.truth_(temp__5823__auto__)){
var id = temp__5823__auto__;
return cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.createAsIfByAssoc([id]),new cljs.core.Keyword(null,"id","id",-1388402092)),options);
} else {
return null;
}
})();
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return options;
}
})())),new cljs.core.Keyword(null,"prepare-canvas","prepare-canvas",1340591613),new cljs.core.Var(function(){return portfolio.ui.canvas.background.prepare_canvas;},new cljs.core.Symbol("portfolio.ui.canvas.background","prepare-canvas","portfolio.ui.canvas.background/prepare-canvas",-1224444684,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"arglists","arglists",1661989754),new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.Keyword(null,"test","test",577538877)],[new cljs.core.Symbol(null,"portfolio.ui.canvas.background","portfolio.ui.canvas.background",1900476903,null),new cljs.core.Symbol(null,"prepare-canvas","prepare-canvas",-1313844156,null),"portfolio/ui/canvas/background.cljs",21,1,18,18,cljs.core.list(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"data","data",1407862150,null),new cljs.core.Symbol(null,"el","el",22330409,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("background","keys","background/keys",-1876510524),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"background-color","background-color",-2084001743,null),new cljs.core.Symbol(null,"body-class","body-class",1006967324,null),new cljs.core.Symbol(null,"document-class","document-class",915506966,null),new cljs.core.Symbol(null,"document-data","document-data",-1586333417,null)], null)], null)], null)),null,(cljs.core.truth_(portfolio.ui.canvas.background.prepare_canvas)?portfolio.ui.canvas.background.prepare_canvas.cljs$lang$test:null)]))], null));
});

//# sourceMappingURL=portfolio.ui.canvas.background.js.map
