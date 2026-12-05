goog.provide('portfolio.ui.components.canvas');
portfolio.ui.components.canvas.get_iframe = (function portfolio$ui$components$canvas$get_iframe(canvas_el){
var G__46483 = canvas_el;
if((G__46483 == null)){
return null;
} else {
return G__46483.querySelector(".canvas");
}
});
portfolio.ui.components.canvas.get_iframe_document = (function portfolio$ui$components$canvas$get_iframe_document(canvas_el){
var G__46487 = canvas_el;
var G__46487__$1 = (((G__46487 == null))?null:portfolio.ui.components.canvas.get_iframe(G__46487));
var G__46487__$2 = (((G__46487__$1 == null))?null:G__46487__$1.contentWindow);
if((G__46487__$2 == null)){
return null;
} else {
return G__46487__$2.document;
}
});
portfolio.ui.components.canvas.get_iframe_body = (function portfolio$ui$components$canvas$get_iframe_body(canvas_el){
var G__46492 = canvas_el;
var G__46492__$1 = (((G__46492 == null))?null:portfolio.ui.components.canvas.get_iframe_document(G__46492));
if((G__46492__$1 == null)){
return null;
} else {
return G__46492__$1.body;
}
});
portfolio.ui.components.canvas.report_error = (function portfolio$ui$components$canvas$report_error(cause,e,scene){
return portfolio.ui.actions.dispatch.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"report-render-error","report-render-error",-2098634445).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"actions","actions",-812656882).cljs$core$IFn$_invoke$arity$1(scene)),null,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword("action","exception","action/exception",-1254845906),e,new cljs.core.Keyword("action","cause","action/cause",1369441962),cause], null)], 0));
});
portfolio.ui.components.canvas.render_scene = (function portfolio$ui$components$canvas$render_scene(el,p__46514){
var map__46515 = p__46514;
var map__46515__$1 = cljs.core.__destructure_map(map__46515);
var scene = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46515__$1,new cljs.core.Keyword(null,"scene","scene",1523800415));
var tools = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46515__$1,new cljs.core.Keyword(null,"tools","tools",-1241731990));
var opt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46515__$1,new cljs.core.Keyword(null,"opt","opt",-794706369));
var iframe = portfolio.ui.components.canvas.get_iframe(el);
var canvas = (function (){var G__46518 = iframe;
var G__46518__$1 = (((G__46518 == null))?null:G__46518.contentDocument);
if((G__46518__$1 == null)){
return null;
} else {
return G__46518__$1.getElementById("canvas");
}
})();
var error = el.querySelector(".error-container");
if(cljs.core.truth_(error)){
error.parentNode.removeChild(error);

(iframe.style.display = "block");
} else {
}

var seq__46519_46699 = cljs.core.seq(tools);
var chunk__46520_46700 = null;
var count__46521_46701 = (0);
var i__46522_46702 = (0);
while(true){
if((i__46522_46702 < count__46521_46701)){
var tool_46703 = chunk__46520_46700.cljs$core$IIndexed$_nth$arity$2(null, i__46522_46702);
try{portfolio.ui.canvas.protocols.prepare_canvas(tool_46703,el,opt);
}catch (e46539){var e_46704 = e46539;
portfolio.ui.components.canvas.report_error(["Failed to prepare canvas with ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(tool_46703))].join(''),e_46704,scene);
}

var G__46705 = seq__46519_46699;
var G__46706 = chunk__46520_46700;
var G__46707 = count__46521_46701;
var G__46708 = (i__46522_46702 + (1));
seq__46519_46699 = G__46705;
chunk__46520_46700 = G__46706;
count__46521_46701 = G__46707;
i__46522_46702 = G__46708;
continue;
} else {
var temp__5823__auto___46709 = cljs.core.seq(seq__46519_46699);
if(temp__5823__auto___46709){
var seq__46519_46710__$1 = temp__5823__auto___46709;
if(cljs.core.chunked_seq_QMARK_(seq__46519_46710__$1)){
var c__5525__auto___46711 = cljs.core.chunk_first(seq__46519_46710__$1);
var G__46712 = cljs.core.chunk_rest(seq__46519_46710__$1);
var G__46713 = c__5525__auto___46711;
var G__46714 = cljs.core.count(c__5525__auto___46711);
var G__46715 = (0);
seq__46519_46699 = G__46712;
chunk__46520_46700 = G__46713;
count__46521_46701 = G__46714;
i__46522_46702 = G__46715;
continue;
} else {
var tool_46716 = cljs.core.first(seq__46519_46710__$1);
try{portfolio.ui.canvas.protocols.prepare_canvas(tool_46716,el,opt);
}catch (e46572){var e_46717 = e46572;
portfolio.ui.components.canvas.report_error(["Failed to prepare canvas with ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(tool_46716))].join(''),e_46717,scene);
}

var G__46718 = cljs.core.next(seq__46519_46710__$1);
var G__46719 = null;
var G__46720 = (0);
var G__46721 = (0);
seq__46519_46699 = G__46718;
chunk__46520_46700 = G__46719;
count__46521_46701 = G__46720;
i__46522_46702 = G__46721;
continue;
}
} else {
}
}
break;
}

try{portfolio.adapter.render_component(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(scene,new cljs.core.Keyword(null,"component","component",1555936782),(function (){var fexpr__46602 = new cljs.core.Keyword(null,"component-fn","component-fn",-266012750).cljs$core$IFn$_invoke$arity$1(scene);
return (fexpr__46602.cljs$core$IFn$_invoke$arity$0 ? fexpr__46602.cljs$core$IFn$_invoke$arity$0() : fexpr__46602.call(null, ));
})()),canvas);

return setTimeout((function (){
var seq__46605_46722 = cljs.core.seq(tools);
var chunk__46606_46723 = null;
var count__46607_46724 = (0);
var i__46608_46725 = (0);
while(true){
if((i__46608_46725 < count__46607_46724)){
var tool_46726 = chunk__46606_46723.cljs$core$IIndexed$_nth$arity$2(null, i__46608_46725);
try{portfolio.ui.canvas.protocols.finalize_canvas(tool_46726,el,opt);
}catch (e46629){var e_46727 = e46629;
portfolio.ui.components.canvas.report_error(["Failed to finalize canvas with ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(tool_46726))].join(''),e_46727,scene);
}

var G__46728 = seq__46605_46722;
var G__46729 = chunk__46606_46723;
var G__46730 = count__46607_46724;
var G__46731 = (i__46608_46725 + (1));
seq__46605_46722 = G__46728;
chunk__46606_46723 = G__46729;
count__46607_46724 = G__46730;
i__46608_46725 = G__46731;
continue;
} else {
var temp__5823__auto___46732 = cljs.core.seq(seq__46605_46722);
if(temp__5823__auto___46732){
var seq__46605_46733__$1 = temp__5823__auto___46732;
if(cljs.core.chunked_seq_QMARK_(seq__46605_46733__$1)){
var c__5525__auto___46734 = cljs.core.chunk_first(seq__46605_46733__$1);
var G__46735 = cljs.core.chunk_rest(seq__46605_46733__$1);
var G__46736 = c__5525__auto___46734;
var G__46737 = cljs.core.count(c__5525__auto___46734);
var G__46738 = (0);
seq__46605_46722 = G__46735;
chunk__46606_46723 = G__46736;
count__46607_46724 = G__46737;
i__46608_46725 = G__46738;
continue;
} else {
var tool_46739 = cljs.core.first(seq__46605_46733__$1);
try{portfolio.ui.canvas.protocols.finalize_canvas(tool_46739,el,opt);
}catch (e46630){var e_46740 = e46630;
portfolio.ui.components.canvas.report_error(["Failed to finalize canvas with ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(tool_46739))].join(''),e_46740,scene);
}

var G__46741 = cljs.core.next(seq__46605_46733__$1);
var G__46742 = null;
var G__46743 = (0);
var G__46744 = (0);
seq__46605_46722 = G__46741;
chunk__46606_46723 = G__46742;
count__46607_46724 = G__46743;
i__46608_46725 = G__46744;
continue;
}
} else {
}
}
break;
}

var temp__5823__auto__ = iframe.contentWindow;
if(cljs.core.truth_(temp__5823__auto__)){
var win = temp__5823__auto__;
return win.postMessage(cljs.core.clj__GT_js(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"event","event",301435442),"scene-rendered",new cljs.core.Keyword(null,"scene-id","scene-id",2130439689),clojure.string.join.cljs$core$IFn$_invoke$arity$2("/",cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.empty_QMARK_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.namespace(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(scene)),cljs.core.name(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(scene))], null)))], null)),"*");
} else {
return null;
}
}),(50));
}catch (e46601){var e = e46601;
return portfolio.ui.components.canvas.report_error(["Failed to render ",["'",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(scene)),"'"].join('')].join(''),e,scene);
}});
portfolio.ui.components.canvas.on_mounted = (function portfolio$ui$components$canvas$on_mounted(el,f){
if(cljs.core.truth_((function (){var G__46632 = el;
var G__46632__$1 = (((G__46632 == null))?null:G__46632.contentDocument);
if((G__46632__$1 == null)){
return null;
} else {
return G__46632__$1.getElementById("canvas");
}
})())){
return (f.cljs$core$IFn$_invoke$arity$0 ? f.cljs$core$IFn$_invoke$arity$0() : f.call(null, ));
} else {
return el.addEventListener("load",(function (_){
var doc = el.contentDocument;
(doc.documentElement.style.height = "auto");

if(cljs.core.truth_(doc.getElementById("canvas"))){
} else {
var el_46745__$1 = doc.createElement("div");
(el_46745__$1.id = "canvas");

doc.body.appendChild(el_46745__$1);
}

return (f.cljs$core$IFn$_invoke$arity$0 ? f.cljs$core$IFn$_invoke$arity$0() : f.call(null, ));
}));
}
});
portfolio.ui.components.canvas.init_canvas = (function portfolio$ui$components$canvas$init_canvas(el,data,f){
var iframe = portfolio.ui.components.canvas.get_iframe(el);
var document__$1 = portfolio.ui.components.canvas.get_iframe_document(el);
var head = document__$1.head;
var loaded = cljs.core.atom.cljs$core$IFn$_invoke$arity$1((0));
var target_n = (cljs.core.count(new cljs.core.Keyword(null,"css-paths","css-paths",582305563).cljs$core$IFn$_invoke$arity$1(data)) + cljs.core.count(new cljs.core.Keyword(null,"script-paths","script-paths",1124171898).cljs$core$IFn$_invoke$arity$1(data)));
var try_complete = (function (){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(target_n,cljs.core.deref(loaded))){
return (f.cljs$core$IFn$_invoke$arity$0 ? f.cljs$core$IFn$_invoke$arity$0() : f.call(null, ));
} else {
return null;
}
});
(document__$1.title = "Component scene");

iframe.contentWindow.addEventListener("message",(function (e){
return window.postMessage(e.data);
}));

try_complete();

var seq__46633_46746 = cljs.core.seq(new cljs.core.Keyword(null,"css-paths","css-paths",582305563).cljs$core$IFn$_invoke$arity$1(data));
var chunk__46634_46747 = null;
var count__46635_46748 = (0);
var i__46636_46749 = (0);
while(true){
if((i__46636_46749 < count__46635_46748)){
var path_46750 = chunk__46634_46747.cljs$core$IIndexed$_nth$arity$2(null, i__46636_46749);
var link_46751 = document.createElement("link");
(link_46751.rel = "stylesheet");

(link_46751.type = "text/css");

(link_46751.href = path_46750);

link_46751.addEventListener("load",((function (seq__46633_46746,chunk__46634_46747,count__46635_46748,i__46636_46749,link_46751,path_46750,iframe,document__$1,head,loaded,target_n,try_complete){
return (function (_){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(loaded,cljs.core.inc);

return try_complete();
});})(seq__46633_46746,chunk__46634_46747,count__46635_46748,i__46636_46749,link_46751,path_46750,iframe,document__$1,head,loaded,target_n,try_complete))
);

head.appendChild(link_46751);


var G__46752 = seq__46633_46746;
var G__46753 = chunk__46634_46747;
var G__46754 = count__46635_46748;
var G__46755 = (i__46636_46749 + (1));
seq__46633_46746 = G__46752;
chunk__46634_46747 = G__46753;
count__46635_46748 = G__46754;
i__46636_46749 = G__46755;
continue;
} else {
var temp__5823__auto___46756 = cljs.core.seq(seq__46633_46746);
if(temp__5823__auto___46756){
var seq__46633_46757__$1 = temp__5823__auto___46756;
if(cljs.core.chunked_seq_QMARK_(seq__46633_46757__$1)){
var c__5525__auto___46758 = cljs.core.chunk_first(seq__46633_46757__$1);
var G__46759 = cljs.core.chunk_rest(seq__46633_46757__$1);
var G__46760 = c__5525__auto___46758;
var G__46761 = cljs.core.count(c__5525__auto___46758);
var G__46762 = (0);
seq__46633_46746 = G__46759;
chunk__46634_46747 = G__46760;
count__46635_46748 = G__46761;
i__46636_46749 = G__46762;
continue;
} else {
var path_46763 = cljs.core.first(seq__46633_46757__$1);
var link_46764 = document.createElement("link");
(link_46764.rel = "stylesheet");

(link_46764.type = "text/css");

(link_46764.href = path_46763);

link_46764.addEventListener("load",((function (seq__46633_46746,chunk__46634_46747,count__46635_46748,i__46636_46749,link_46764,path_46763,seq__46633_46757__$1,temp__5823__auto___46756,iframe,document__$1,head,loaded,target_n,try_complete){
return (function (_){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(loaded,cljs.core.inc);

return try_complete();
});})(seq__46633_46746,chunk__46634_46747,count__46635_46748,i__46636_46749,link_46764,path_46763,seq__46633_46757__$1,temp__5823__auto___46756,iframe,document__$1,head,loaded,target_n,try_complete))
);

head.appendChild(link_46764);


var G__46765 = cljs.core.next(seq__46633_46757__$1);
var G__46766 = null;
var G__46767 = (0);
var G__46768 = (0);
seq__46633_46746 = G__46765;
chunk__46634_46747 = G__46766;
count__46635_46748 = G__46767;
i__46636_46749 = G__46768;
continue;
}
} else {
}
}
break;
}

var seq__46639_46769 = cljs.core.seq(new cljs.core.Keyword(null,"script-paths","script-paths",1124171898).cljs$core$IFn$_invoke$arity$1(data));
var chunk__46640_46770 = null;
var count__46641_46771 = (0);
var i__46642_46772 = (0);
while(true){
if((i__46642_46772 < count__46641_46771)){
var path_46773 = chunk__46640_46770.cljs$core$IIndexed$_nth$arity$2(null, i__46642_46772);
var link_46774 = document.createElement("script");
(link_46774.type = "text/javascript");

(link_46774.src = path_46773);

link_46774.addEventListener("load",((function (seq__46639_46769,chunk__46640_46770,count__46641_46771,i__46642_46772,link_46774,path_46773,iframe,document__$1,head,loaded,target_n,try_complete){
return (function (_){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(loaded,cljs.core.inc);

return try_complete();
});})(seq__46639_46769,chunk__46640_46770,count__46641_46771,i__46642_46772,link_46774,path_46773,iframe,document__$1,head,loaded,target_n,try_complete))
);

head.appendChild(link_46774);


var G__46775 = seq__46639_46769;
var G__46776 = chunk__46640_46770;
var G__46777 = count__46641_46771;
var G__46778 = (i__46642_46772 + (1));
seq__46639_46769 = G__46775;
chunk__46640_46770 = G__46776;
count__46641_46771 = G__46777;
i__46642_46772 = G__46778;
continue;
} else {
var temp__5823__auto___46779 = cljs.core.seq(seq__46639_46769);
if(temp__5823__auto___46779){
var seq__46639_46780__$1 = temp__5823__auto___46779;
if(cljs.core.chunked_seq_QMARK_(seq__46639_46780__$1)){
var c__5525__auto___46781 = cljs.core.chunk_first(seq__46639_46780__$1);
var G__46782 = cljs.core.chunk_rest(seq__46639_46780__$1);
var G__46783 = c__5525__auto___46781;
var G__46784 = cljs.core.count(c__5525__auto___46781);
var G__46785 = (0);
seq__46639_46769 = G__46782;
chunk__46640_46770 = G__46783;
count__46641_46771 = G__46784;
i__46642_46772 = G__46785;
continue;
} else {
var path_46786 = cljs.core.first(seq__46639_46780__$1);
var link_46787 = document.createElement("script");
(link_46787.type = "text/javascript");

(link_46787.src = path_46786);

link_46787.addEventListener("load",((function (seq__46639_46769,chunk__46640_46770,count__46641_46771,i__46642_46772,link_46787,path_46786,seq__46639_46780__$1,temp__5823__auto___46779,iframe,document__$1,head,loaded,target_n,try_complete){
return (function (_){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(loaded,cljs.core.inc);

return try_complete();
});})(seq__46639_46769,chunk__46640_46770,count__46641_46771,i__46642_46772,link_46787,path_46786,seq__46639_46780__$1,temp__5823__auto___46779,iframe,document__$1,head,loaded,target_n,try_complete))
);

head.appendChild(link_46787);


var G__46788 = cljs.core.next(seq__46639_46780__$1);
var G__46789 = null;
var G__46790 = (0);
var G__46791 = (0);
seq__46639_46769 = G__46788;
chunk__46640_46770 = G__46789;
count__46641_46771 = G__46790;
i__46642_46772 = G__46791;
continue;
}
} else {
}
}
break;
}

var vec__46643 = new cljs.core.Keyword("viewport","padding","viewport/padding",-1583726021).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"opt","opt",-794706369).cljs$core$IFn$_invoke$arity$1(data));
var t = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46643,(0),null);
var r = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46643,(1),null);
var b = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46643,(2),null);
var l = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46643,(3),null);
if(cljs.core.truth_(t)){
(document__$1.body.style.paddingTop = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(t),"px"].join(''));
} else {
}

if(cljs.core.truth_(r)){
(document__$1.body.style.paddingBottom = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(r),"px"].join(''));
} else {
}

if(cljs.core.truth_(b)){
(document__$1.documentElement.style.paddingLeft = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(b),"px"].join(''));
} else {
}

if(cljs.core.truth_(l)){
return (document__$1.documentElement.style.paddingRight = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(l),"px"].join(''));
} else {
return null;
}
});
portfolio.ui.components.canvas.get_rendered_data = (function portfolio$ui$components$canvas$get_rendered_data(p__46646){
var map__46647 = p__46646;
var map__46647__$1 = cljs.core.__destructure_map(map__46647);
var scene = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46647__$1,new cljs.core.Keyword(null,"scene","scene",1523800415));
var opt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46647__$1,new cljs.core.Keyword(null,"opt","opt",-794706369));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"rendered","rendered",-1352292910),new cljs.core.Keyword(null,"rendered-data","rendered-data",1076820229).cljs$core$IFn$_invoke$arity$1(scene),new cljs.core.Keyword(null,"portfolio-options","portfolio-options",1713910798),opt], null);
});
portfolio.ui.components.canvas.process_render_queue = (function portfolio$ui$components$canvas$process_render_queue(el){
if(cljs.core.truth_(el.renderFromQueue)){
return portfolio.ui.components.canvas.on_mounted(portfolio.ui.components.canvas.get_iframe(el),(function (){
var temp__5823__auto__ = el.renderQueue;
if(cljs.core.truth_(temp__5823__auto__)){
var data = temp__5823__auto__;
(el.renderQueue = null);

(el.renderedData = portfolio.ui.components.canvas.get_rendered_data(data));

return portfolio.ui.components.canvas.render_scene(el,data);
} else {
return null;
}
}));
} else {
return null;
}
});
portfolio.ui.components.canvas.novel_render_QMARK_ = (function portfolio$ui$components$canvas$novel_render_QMARK_(el,data){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(el.renderedData,portfolio.ui.components.canvas.get_rendered_data(data));
});
portfolio.ui.components.canvas.enqueue_render_data = (function portfolio$ui$components$canvas$enqueue_render_data(el,data){
if(portfolio.ui.components.canvas.novel_render_QMARK_(el,data)){
(el.renderQueue = data);

return portfolio.ui.components.canvas.process_render_queue(el);
} else {
return null;
}
});
/**
 * 
 */
portfolio.ui.components.canvas.Canvas = (function (){var G__46648 = (function (data){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"background","background",-863952629),(function (){var or__5002__auto__ = new cljs.core.Keyword("background","background-color","background/background-color",1902638780).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"opt","opt",-794706369).cljs$core$IFn$_invoke$arity$1(data));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "var(--canvas-bg)";
}
})(),new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"transition","transition",765692007),"width 0.25s, height 0.25s"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"iframe.canvas","iframe.canvas",2014956060),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"src","src",-1651076051),(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"canvas-path","canvas-path",658132618).cljs$core$IFn$_invoke$arity$1(data);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "/portfolio/canvas.html";
}
})(),new cljs.core.Keyword(null,"title","title",636505583),"Component scene",new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"border","border",1444987323),"none",new cljs.core.Keyword(null,"flex-grow","flex-grow",1865160747),"1",new cljs.core.Keyword(null,"width","width",-384071477),(function (){var or__5002__auto__ = ((typeof new cljs.core.Keyword("viewport","width","viewport/width",809992237).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"opt","opt",-794706369).cljs$core$IFn$_invoke$arity$1(data)) === 'number')?new cljs.core.Keyword("viewport","width","viewport/width",809992237).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"opt","opt",-794706369).cljs$core$IFn$_invoke$arity$1(data)):null);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "100%";
}
})(),new cljs.core.Keyword(null,"height","height",1025178622),((typeof new cljs.core.Keyword("viewport","height","viewport/height",1951335772).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"opt","opt",-794706369).cljs$core$IFn$_invoke$arity$1(data)) === 'number')?new cljs.core.Keyword("viewport","height","viewport/height",1951335772).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"opt","opt",-794706369).cljs$core$IFn$_invoke$arity$1(data)):null)], null)], null)], null)], null);
});
var G__46649 = new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"name","name",1843675177),"portfolio.ui.components.canvas/Canvas",new cljs.core.Keyword(null,"keyfn","keyfn",780060332),(function (p__46650){
var map__46651 = p__46650;
var map__46651__$1 = cljs.core.__destructure_map(map__46651);
var css_paths = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46651__$1,new cljs.core.Keyword(null,"css-paths","css-paths",582305563));
var script_paths = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46651__$1,new cljs.core.Keyword(null,"script-paths","script-paths",1124171898));
return clojure.string.join.cljs$core$IFn$_invoke$arity$1(cljs.core.sort.cljs$core$IFn$_invoke$arity$1(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(css_paths,script_paths)));
}),new cljs.core.Keyword(null,"on-mount","on-mount",-1236735840),(function (el,data){
(el.renderQueue = data);

return portfolio.ui.components.canvas.on_mounted(portfolio.ui.components.canvas.get_iframe(el),(function (){
return portfolio.ui.components.canvas.init_canvas(el,data,(function (){
(el.renderFromQueue = true);

return portfolio.ui.components.canvas.process_render_queue(el);
}));
}));
}),new cljs.core.Keyword(null,"on-update","on-update",1680216496),(function (el,data){
return portfolio.ui.components.canvas.enqueue_render_data(el,data);
})], null);
return (dumdom.core.component.cljs$core$IFn$_invoke$arity$2 ? dumdom.core.component.cljs$core$IFn$_invoke$arity$2(G__46648,G__46649) : dumdom.core.component.call(null, G__46648,G__46649));
})();
/**
 * 
 */
portfolio.ui.components.canvas.Toolbar = (function (){var G__46652 = (function (p__46654){
var map__46655 = p__46654;
var map__46655__$1 = cljs.core.__destructure_map(map__46655);
var buttons = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46655__$1,new cljs.core.Keyword(null,"buttons","buttons",-1953831197));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"nav","nav",719540477),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"color","color",1011675173),new cljs.core.Keyword(null,"min-height","min-height",398480837),new cljs.core.Keyword(null,"background","background",-863952629),new cljs.core.Keyword(null,"padding-right","padding-right",-1250249681),new cljs.core.Keyword(null,"padding-left","padding-left",-1180879053),new cljs.core.Keyword(null,"justify-content","justify-content",-1990475787),new cljs.core.Keyword(null,"gap","gap",80255254),new cljs.core.Keyword(null,"display","display",242065432),new cljs.core.Keyword(null,"border-bottom","border-bottom",2110948415)],["var(--fg)",(48),"var(--bg)",(20),(20),"space-between",(10),"flex","1px solid var(--separator)"])], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"align-items","align-items",-267946462),"center",new cljs.core.Keyword(null,"gap","gap",80255254),(10)], null)], null),(function (){var iter__5480__auto__ = (function portfolio$ui$components$canvas$iter__46656(s__46657){
return (new cljs.core.LazySeq(null,(function (){
var s__46657__$1 = s__46657;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__46657__$1);
if(temp__5823__auto__){
var s__46657__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__46657__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__46657__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__46659 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__46658 = (0);
while(true){
if((i__46658 < size__5479__auto__)){
var tool = cljs.core._nth(c__5478__auto__,i__46658);
cljs.core.chunk_append(b__46659,portfolio.ui.canvas.protocols.render_toolbar_button(tool));

var G__46796 = (i__46658 + (1));
i__46658 = G__46796;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__46659),portfolio$ui$components$canvas$iter__46656(cljs.core.chunk_rest(s__46657__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__46659),null);
}
} else {
var tool = cljs.core.first(s__46657__$2);
return cljs.core.cons(portfolio.ui.canvas.protocols.render_toolbar_button(tool),portfolio$ui$components$canvas$iter__46656(cljs.core.rest(s__46657__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"right","right",-452581833),null], null), null),new cljs.core.Keyword(null,"align","align",1964212802)),buttons));
})()], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"align-items","align-items",-267946462),"center",new cljs.core.Keyword(null,"gap","gap",80255254),(10)], null)], null),(function (){var iter__5480__auto__ = (function portfolio$ui$components$canvas$iter__46660(s__46661){
return (new cljs.core.LazySeq(null,(function (){
var s__46661__$1 = s__46661;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__46661__$1);
if(temp__5823__auto__){
var s__46661__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__46661__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__46661__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__46663 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__46662 = (0);
while(true){
if((i__46662 < size__5479__auto__)){
var tool = cljs.core._nth(c__5478__auto__,i__46662);
cljs.core.chunk_append(b__46663,portfolio.ui.canvas.protocols.render_toolbar_button(tool));

var G__46797 = (i__46662 + (1));
i__46662 = G__46797;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__46663),portfolio$ui$components$canvas$iter__46660(cljs.core.chunk_rest(s__46661__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__46663),null);
}
} else {
var tool = cljs.core.first(s__46661__$2);
return cljs.core.cons(portfolio.ui.canvas.protocols.render_toolbar_button(tool),portfolio$ui$components$canvas$iter__46660(cljs.core.rest(s__46661__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"right","right",-452581833),null], null), null),new cljs.core.Keyword(null,"align","align",1964212802)),buttons));
})()], null)], null);
});
var G__46653 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"name","name",1843675177),"portfolio.ui.components.canvas/Toolbar"], null);
return (dumdom.core.component.cljs$core$IFn$_invoke$arity$2 ? dumdom.core.component.cljs$core$IFn$_invoke$arity$2(G__46652,G__46653) : dumdom.core.component.call(null, G__46652,G__46653));
})();
/**
 * 
 */
portfolio.ui.components.canvas.CanvasPanel = (function (){var G__46664 = (function (data){
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"border-top","border-top",-158897573),"1px solid #ccc",new cljs.core.Keyword(null,"background","background",-863952629),"#ffffff",new cljs.core.Keyword(null,"height","height",1025178622),(cljs.core.truth_(new cljs.core.Keyword(null,"minimized?","minimized?",1807883709).cljs$core$IFn$_invoke$arity$1(data))?"40px":"30%"),new cljs.core.Keyword(null,"transition","transition",765692007),"height 0.25s",new cljs.core.Keyword(null,"position","position",-2011731912),"relative"], null)], null),(function (){var temp__5823__auto__ = new cljs.core.Keyword(null,"button","button",1456579943).cljs$core$IFn$_invoke$arity$1(data);
if(cljs.core.truth_(temp__5823__auto__)){
var button = temp__5823__auto__;
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"position","position",-2011731912),"absolute",new cljs.core.Keyword(null,"right","right",-452581833),(20),new cljs.core.Keyword(null,"top","top",-1856271961),(10)], null)], null),(portfolio.ui.components.triangle.TriangleButton.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.triangle.TriangleButton.cljs$core$IFn$_invoke$arity$1(button) : portfolio.ui.components.triangle.TriangleButton.call(null, button))], null);
} else {
return null;
}
})(),(portfolio.ui.components.tab_bar.TabBar.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.tab_bar.TabBar.cljs$core$IFn$_invoke$arity$1(data) : portfolio.ui.components.tab_bar.TabBar.call(null, data)),(function (){var G__46666 = data;
var G__46666__$1 = (((G__46666 == null))?null:new cljs.core.Keyword(null,"content","content",15833224).cljs$core$IFn$_invoke$arity$1(G__46666));
if((G__46666__$1 == null)){
return null;
} else {
return portfolio.ui.view.render_view(G__46666__$1);
}
})()], null);
});
var G__46665 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"name","name",1843675177),"portfolio.ui.components.canvas/CanvasPanel"], null);
return (dumdom.core.component.cljs$core$IFn$_invoke$arity$2 ? dumdom.core.component.cljs$core$IFn$_invoke$arity$2(G__46664,G__46665) : dumdom.core.component.call(null, G__46664,G__46665));
})();
/**
 * 
 */
portfolio.ui.components.canvas.CanvasHeader = (function (){var G__46667 = (function (p__46669){
var map__46670 = p__46669;
var map__46670__$1 = cljs.core.__destructure_map(map__46670);
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46670__$1,new cljs.core.Keyword(null,"title","title",636505583));
var url = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46670__$1,new cljs.core.Keyword(null,"url","url",276297046));
var description = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46670__$1,new cljs.core.Keyword(null,"description","description",-1428560544));
var code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46670__$1,new cljs.core.Keyword(null,"code","code",1586293142));
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"margin","margin",-995903681),"20px"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2.h3","h2.h3",132008135),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),((cljs.core.empty_QMARK_(description))?null:new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"margin","margin",-995903681),"0 0 10px"], null))], null),(cljs.core.truth_(url)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"href","href",-793805698),url], null),title], null):title)], null),((cljs.core.empty_QMARK_(description))?null:(function (){var G__46671 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"markdown","markdown",1227225089),description,new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Keyword(null,"p","p",151049309)], null);
return (portfolio.ui.components.markdown.Markdown.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.markdown.Markdown.cljs$core$IFn$_invoke$arity$1(G__46671) : portfolio.ui.components.markdown.Markdown.call(null, G__46671));
})()),((cljs.core.empty_QMARK_(code))?null:new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"margin","margin",-995903681),"20px 0"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3.h4","h3.h4",122011178),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"margin","margin",-995903681),"10px 0"], null)], null),"Scene code"], null),(function (){var G__46672 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"code","code",1586293142),code], null);
return (portfolio.ui.components.code.Code.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.code.Code.cljs$core$IFn$_invoke$arity$1(G__46672) : portfolio.ui.components.code.Code.call(null, G__46672));
})()], null))], null);
});
var G__46668 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"portfolio.ui.components.canvas/CanvasHeader",new cljs.core.Keyword(null,"keyfn","keyfn",780060332),new cljs.core.Keyword(null,"title","title",636505583)], null);
return (dumdom.core.component.cljs$core$IFn$_invoke$arity$2 ? dumdom.core.component.cljs$core$IFn$_invoke$arity$2(G__46667,G__46668) : dumdom.core.component.call(null, G__46667,G__46668));
})();
portfolio.ui.components.canvas.render_canvas = (function portfolio$ui$components$canvas$render_canvas(data){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.canvas-wrapper","div.canvas-wrapper",77954480),cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.truth_(cljs.core.not_empty(cljs.core.select_keys(data,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"description","description",-1428560544),new cljs.core.Keyword(null,"code","code",1586293142)], null))))?(portfolio.ui.components.canvas.CanvasHeader.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.canvas.CanvasHeader.cljs$core$IFn$_invoke$arity$1(data) : portfolio.ui.components.canvas.CanvasHeader.call(null, data)):null),(cljs.core.truth_(new cljs.core.Keyword(null,"scene","scene",1523800415).cljs$core$IFn$_invoke$arity$1(data))?(cljs.core.truth_((function (){var or__5002__auto__ = cljs.core.not(new cljs.core.Keyword(null,"component-fn","component-fn",-266012750).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"scene","scene",1523800415).cljs$core$IFn$_invoke$arity$1(data)));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"scene","scene",1523800415).cljs$core$IFn$_invoke$arity$1(data));
}
})())?(function (){var G__46673 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"scene","scene",1523800415).cljs$core$IFn$_invoke$arity$1(data));
return (portfolio.ui.components.error.Error.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.error.Error.cljs$core$IFn$_invoke$arity$1(G__46673) : portfolio.ui.components.error.Error.call(null, G__46673));
})():(portfolio.ui.components.canvas.Canvas.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.canvas.Canvas.cljs$core$IFn$_invoke$arity$1(data) : portfolio.ui.components.canvas.Canvas.call(null, data))):null)], null))], null);
});
portfolio.ui.components.canvas.direction = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"rows","rows",850049680),"column",new cljs.core.Keyword(null,"cols","cols",-1914801295),"row"], null);
/**
 * 
 */
portfolio.ui.components.canvas.WrappedMenuBar = (function (){var G__46674 = (function (menu_bar){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"background","background",-863952629),"var(--bg)",new cljs.core.Keyword(null,"color","color",1011675173),"var(--fg)",new cljs.core.Keyword(null,"padding","padding",1660304693),"10px 20px"], null)], null),(function (){var G__46676 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(menu_bar,new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"small","small",2133478704));
return (portfolio.ui.components.menu_bar.MenuBar.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.menu_bar.MenuBar.cljs$core$IFn$_invoke$arity$1(G__46676) : portfolio.ui.components.menu_bar.MenuBar.call(null, G__46676));
})()], null);
});
var G__46675 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"name","name",1843675177),"portfolio.ui.components.canvas/WrappedMenuBar"], null);
return (dumdom.core.component.cljs$core$IFn$_invoke$arity$2 ? dumdom.core.component.cljs$core$IFn$_invoke$arity$2(G__46674,G__46675) : dumdom.core.component.call(null, G__46674,G__46675));
})();
portfolio.ui.components.canvas.get_grid_styles = (function portfolio$ui$components$canvas$get_grid_styles(data){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"position","position",-2011731912),"absolute",new cljs.core.Keyword(null,"overflow","overflow",2058931880),"hidden"], null),(cljs.core.truth_(new cljs.core.Keyword(null,"height","height",1025178622).cljs$core$IFn$_invoke$arity$1(data))?new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"left","left",-399115937),(0),new cljs.core.Keyword(null,"right","right",-452581833),(0),new cljs.core.Keyword(null,"top","top",-1856271961),new cljs.core.Keyword(null,"offset","offset",296498311).cljs$core$IFn$_invoke$arity$1(data),new cljs.core.Keyword(null,"height","height",1025178622),new cljs.core.Keyword(null,"height","height",1025178622).cljs$core$IFn$_invoke$arity$1(data)], null):new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"top","top",-1856271961),(0),new cljs.core.Keyword(null,"bottom","bottom",-1550509018),(0),new cljs.core.Keyword(null,"left","left",-399115937),new cljs.core.Keyword(null,"offset","offset",296498311).cljs$core$IFn$_invoke$arity$1(data),new cljs.core.Keyword(null,"width","width",-384071477),new cljs.core.Keyword(null,"width","width",-384071477).cljs$core$IFn$_invoke$arity$1(data)], null)));
});
portfolio.ui.components.canvas.touch_x = (function portfolio$ui$components$canvas$touch_x(e){
var or__5002__auto__ = (function (){var G__46677 = e;
var G__46677__$1 = (((G__46677 == null))?null:G__46677.changedTouches);
var G__46677__$2 = (((G__46677__$1 == null))?null:(G__46677__$1[(0)]));
if((G__46677__$2 == null)){
return null;
} else {
return G__46677__$2.screenX;
}
})();
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return e.screenX;
}
});
portfolio.ui.components.canvas.touch_y = (function portfolio$ui$components$canvas$touch_y(e){
var or__5002__auto__ = (function (){var G__46678 = e;
var G__46678__$1 = (((G__46678 == null))?null:G__46678.changedTouches);
var G__46678__$2 = (((G__46678__$1 == null))?null:(G__46678__$1[(0)]));
if((G__46678__$2 == null)){
return null;
} else {
return G__46678__$2.screenY;
}
})();
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return e.screenY;
}
});
portfolio.ui.components.canvas.get_style_n = (function portfolio$ui$components$canvas$get_style_n(style,prop){
return parseInt(style.getPropertyValue(prop),(10));
});
portfolio.ui.components.canvas.get_dim = (function portfolio$ui$components$canvas$get_dim(props,el){
var style = window.getComputedStyle(el);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"horizontal","horizontal",2062109475),new cljs.core.Keyword(null,"kind","kind",-717265803).cljs$core$IFn$_invoke$arity$1(props))){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"size","size",1098693007),portfolio.ui.components.canvas.get_style_n(style,"height"),new cljs.core.Keyword(null,"offset","offset",296498311),portfolio.ui.components.canvas.get_style_n(style,"top")], null);
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"size","size",1098693007),portfolio.ui.components.canvas.get_style_n(style,"width"),new cljs.core.Keyword(null,"offset","offset",296498311),portfolio.ui.components.canvas.get_style_n(style,"left")], null);
}
});
portfolio.ui.components.canvas.set_size = (function portfolio$ui$components$canvas$set_size(props,el,size){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"horizontal","horizontal",2062109475),new cljs.core.Keyword(null,"kind","kind",-717265803).cljs$core$IFn$_invoke$arity$1(props))){
return (el.style.height = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(size),"px"].join(''));
} else {
return (el.style.width = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(size),"px"].join(''));
}
});
portfolio.ui.components.canvas.set_offset = (function portfolio$ui$components$canvas$set_offset(props,el,offset){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"horizontal","horizontal",2062109475),new cljs.core.Keyword(null,"kind","kind",-717265803).cljs$core$IFn$_invoke$arity$1(props))){
return (el.style.top = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(offset),"px"].join(''));
} else {
return (el.style.left = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(offset),"px"].join(''));
}
});
portfolio.ui.components.canvas.get_neighbour = (function portfolio$ui$components$canvas$get_neighbour(el){
return el.nextSibling;
});
/**
 * 
 */
portfolio.ui.components.canvas.Handle = (function (){var G__46679 = (function (p__46681){
var map__46682 = p__46681;
var map__46682__$1 = cljs.core.__destructure_map(map__46682);
var kind = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46682__$1,new cljs.core.Keyword(null,"kind","kind",-717265803));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.draggable","div.draggable",-249226727),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"horizontal","horizontal",2062109475),kind))?new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"border-bottom","border-bottom",2110948415),"3px solid var(--hard-separator)",new cljs.core.Keyword(null,"padding-top","padding-top",1929675955),(30),new cljs.core.Keyword(null,"position","position",-2011731912),"absolute",new cljs.core.Keyword(null,"bottom","bottom",-1550509018),(0),new cljs.core.Keyword(null,"left","left",-399115937),(0),new cljs.core.Keyword(null,"right","right",-452581833),(0)], null):new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"position","position",-2011731912),"absolute",new cljs.core.Keyword(null,"border-right","border-right",-668932860),"3px solid var(--hard-separator)",new cljs.core.Keyword(null,"padding-left","padding-left",-1180879053),(20),new cljs.core.Keyword(null,"right","right",-452581833),(0),new cljs.core.Keyword(null,"top","top",-1856271961),(0),new cljs.core.Keyword(null,"bottom","bottom",-1550509018),(0)], null))], null)], null);
});
var G__46680 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"portfolio.ui.components.canvas/Handle",new cljs.core.Keyword(null,"on-mount","on-mount",-1236735840),(function (el,props){
var state = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var f = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"horizontal","horizontal",2062109475),new cljs.core.Keyword(null,"kind","kind",-717265803).cljs$core$IFn$_invoke$arity$1(props)))?portfolio.ui.components.canvas.touch_y:portfolio.ui.components.canvas.touch_x);
var container = el.parentNode;
el.addEventListener("mousedown",(function (e){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(state,cljs.core.assoc,new cljs.core.Keyword(null,"dragging?","dragging?",-995941410),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"start","start",-355208981),(f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(e) : f.call(null, e)),new cljs.core.Keyword(null,"dim","dim",-497244536),portfolio.ui.components.canvas.get_dim(props,container),new cljs.core.Keyword(null,"neighbour-dim","neighbour-dim",33598256),portfolio.ui.components.canvas.get_dim(props,portfolio.ui.components.canvas.get_neighbour(container))], 0));

e.preventDefault();

return el.classList.add("dragging");
}));

document.body.addEventListener("mousemove",(function (e){
var map__46683 = cljs.core.deref(state);
var map__46683__$1 = cljs.core.__destructure_map(map__46683);
var dragging_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46683__$1,new cljs.core.Keyword(null,"dragging?","dragging?",-995941410));
var start = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46683__$1,new cljs.core.Keyword(null,"start","start",-355208981));
var dim = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46683__$1,new cljs.core.Keyword(null,"dim","dim",-497244536));
var neighbour_dim = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46683__$1,new cljs.core.Keyword(null,"neighbour-dim","neighbour-dim",33598256));
if(cljs.core.truth_(dragging_QMARK_)){
var offset = ((f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(e) : f.call(null, e)) - start);
var neighbour = portfolio.ui.components.canvas.get_neighbour(container);
portfolio.ui.components.canvas.set_size(props,container,(new cljs.core.Keyword(null,"size","size",1098693007).cljs$core$IFn$_invoke$arity$1(dim) + offset));

portfolio.ui.components.canvas.set_offset(props,neighbour,(new cljs.core.Keyword(null,"offset","offset",296498311).cljs$core$IFn$_invoke$arity$1(neighbour_dim) + offset));

return portfolio.ui.components.canvas.set_size(props,neighbour,(new cljs.core.Keyword(null,"size","size",1098693007).cljs$core$IFn$_invoke$arity$1(neighbour_dim) - offset));
} else {
return null;
}
}));

return document.body.addEventListener("mouseup",(function (_e){
if(cljs.core.truth_(new cljs.core.Keyword(null,"dragging?","dragging?",-995941410).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state)))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(state,cljs.core.dissoc,new cljs.core.Keyword(null,"dragging?","dragging?",-995941410));

return el.classList.remove("dragging");
} else {
return null;
}
}));
})], null);
return (dumdom.core.component.cljs$core$IFn$_invoke$arity$2 ? dumdom.core.component.cljs$core$IFn$_invoke$arity$2(G__46679,G__46680) : dumdom.core.component.call(null, G__46679,G__46680));
})();
portfolio.ui.components.canvas.render_hud = (function portfolio$ui$components$canvas$render_hud(hud){
return portfolio.ui.components.hud.render_hud.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"action","action",-811238024),new cljs.core.Keyword(null,"action","action",-811238024).cljs$core$IFn$_invoke$arity$1(hud),new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"position","position",-2011731912),"absolute",new cljs.core.Keyword(null,"bottom","bottom",-1550509018),(20),new cljs.core.Keyword(null,"left","left",-399115937),(20),new cljs.core.Keyword(null,"right","right",-452581833),(20)], null)], null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var temp__5823__auto__ = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(hud);
if(cljs.core.truth_(temp__5823__auto__)){
var error = temp__5823__auto__;
return (portfolio.ui.components.error.Error.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.error.Error.cljs$core$IFn$_invoke$arity$1(error) : portfolio.ui.components.error.Error.call(null, error));
} else {
return null;
}
})()], 0));
});
/**
 * 
 */
portfolio.ui.components.canvas.Pane = (function (){var G__46684 = (function (p__46686){
var map__46687 = p__46686;
var map__46687__$1 = cljs.core.__destructure_map(map__46687);
var data = map__46687__$1;
var canvases = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46687__$1,new cljs.core.Keyword(null,"canvases","canvases",-441653731));
var description = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46687__$1,new cljs.core.Keyword(null,"description","description",-1428560544));
var browser = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46687__$1,new cljs.core.Keyword(null,"browser","browser",828191719));
var background = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46687__$1,new cljs.core.Keyword(null,"background","background",-863952629));
var menu_bar = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46687__$1,new cljs.core.Keyword(null,"menu-bar","menu-bar",-1688157683));
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46687__$1,new cljs.core.Keyword(null,"title","title",636505583));
var handle = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46687__$1,new cljs.core.Keyword(null,"handle","handle",1538948854));
var toolbar = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46687__$1,new cljs.core.Keyword(null,"toolbar","toolbar",-1172789065));
var class_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46687__$1,new cljs.core.Keyword(null,"class-name","class-name",945142584));
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.pane","div.pane",24297878),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),cljs.core.into.cljs$core$IFn$_invoke$arity$2(portfolio.ui.components.canvas.get_grid_styles(data),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"min-height","min-height",398480837),"100%",new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"flex-direction","flex-direction",364609438),"column"], null))], null),(function (){var G__46688 = toolbar;
if((G__46688 == null)){
return null;
} else {
return (portfolio.ui.components.canvas.Toolbar.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.canvas.Toolbar.cljs$core$IFn$_invoke$arity$1(G__46688) : portfolio.ui.components.canvas.Toolbar.call(null, G__46688));
}
})(),(function (){var G__46689 = menu_bar;
if((G__46689 == null)){
return null;
} else {
return (portfolio.ui.components.canvas.WrappedMenuBar.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.canvas.WrappedMenuBar.cljs$core$IFn$_invoke$arity$1(G__46689) : portfolio.ui.components.canvas.WrappedMenuBar.call(null, G__46689));
}
})(),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"style","style",-496642736),cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"overflow","overflow",2058931880),"auto",new cljs.core.Keyword(null,"flex-grow","flex-grow",1865160747),(1),new cljs.core.Keyword(null,"transition","transition",765692007),"background 0.15s",new cljs.core.Keyword(null,"background","background",-863952629),background], null)], 0)),new cljs.core.Keyword(null,"class","class",-2030961996),(cljs.core.truth_(new cljs.core.Keyword(null,"items","items",1031954938).cljs$core$IFn$_invoke$arity$1(browser))?new cljs.core.Keyword(null,"dark","dark",1818973999):class_name)], null),(cljs.core.truth_(new cljs.core.Keyword(null,"items","items",1031954938).cljs$core$IFn$_invoke$arity$1(browser))?(portfolio.ui.components.browser.Browser.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.browser.Browser.cljs$core$IFn$_invoke$arity$1(browser) : portfolio.ui.components.browser.Browser.call(null, browser)):null),(cljs.core.truth_((function (){var or__5002__auto__ = title;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return description;
}
})())?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"margin","margin",-995903681),"20px"], null)], null),(cljs.core.truth_(title)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1.h1","h1.h1",-1010377955),title], null):null),(cljs.core.truth_(description)?(function (){var G__46690 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"markdown","markdown",1227225089),description], null);
return (portfolio.ui.components.markdown.Markdown.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.markdown.Markdown.cljs$core$IFn$_invoke$arity$1(G__46690) : portfolio.ui.components.markdown.Markdown.call(null, G__46690));
})():null)], null):null),((cljs.core.seq(canvases))?cljs.core.map.cljs$core$IFn$_invoke$arity$2(portfolio.ui.components.canvas.render_canvas,canvases):null)], null),(function (){var G__46691 = handle;
if((G__46691 == null)){
return null;
} else {
return (portfolio.ui.components.canvas.Handle.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.canvas.Handle.cljs$core$IFn$_invoke$arity$1(G__46691) : portfolio.ui.components.canvas.Handle.call(null, G__46691));
}
})()], null);
});
var G__46685 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"portfolio.ui.components.canvas/Pane",new cljs.core.Keyword(null,"keyfn","keyfn",780060332),new cljs.core.Keyword(null,"id","id",-1388402092)], null);
return (dumdom.core.component.cljs$core$IFn$_invoke$arity$2 ? dumdom.core.component.cljs$core$IFn$_invoke$arity$2(G__46684,G__46685) : dumdom.core.component.call(null, G__46684,G__46685));
})();
portfolio.ui.components.canvas.render_layout = (function portfolio$ui$components$canvas$render_layout(data){
if(cljs.core.truth_((function (){var G__46693 = new cljs.core.Keyword(null,"kind","kind",-717265803).cljs$core$IFn$_invoke$arity$1(data);
var fexpr__46692 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"rows","rows",850049680),null,new cljs.core.Keyword(null,"cols","cols",-1914801295),null], null), null);
return (fexpr__46692.cljs$core$IFn$_invoke$arity$1 ? fexpr__46692.cljs$core$IFn$_invoke$arity$1(G__46693) : fexpr__46692.call(null, G__46693));
})())){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"style","style",-496642736),portfolio.ui.components.canvas.get_grid_styles(data),new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.Keyword(null,"kind","kind",-717265803).cljs$core$IFn$_invoke$arity$1(data)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$2(portfolio.ui.components.canvas.render_layout,new cljs.core.Keyword(null,"xs","xs",649443341).cljs$core$IFn$_invoke$arity$1(data)),(function (){var G__46694 = new cljs.core.Keyword(null,"handle","handle",1538948854).cljs$core$IFn$_invoke$arity$1(data);
if((G__46694 == null)){
return null;
} else {
return (portfolio.ui.components.canvas.Handle.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.canvas.Handle.cljs$core$IFn$_invoke$arity$1(G__46694) : portfolio.ui.components.canvas.Handle.call(null, G__46694));
}
})()], null);
} else {
return (portfolio.ui.components.canvas.Pane.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.canvas.Pane.cljs$core$IFn$_invoke$arity$1(data) : portfolio.ui.components.canvas.Pane.call(null, data));
}
});
/**
 * 
 */
portfolio.ui.components.canvas.CanvasView = (function (){var G__46695 = (function (data){
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"flex-grow","flex-grow",1865160747),(1),new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"flex-direction","flex-direction",364609438),"column"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"flex-grow","flex-grow",1865160747),(1),new cljs.core.Keyword(null,"position","position",-2011731912),"relative"], null)], null),portfolio.ui.components.canvas.render_layout(data)], null),(function (){var G__46697 = data;
var G__46697__$1 = (((G__46697 == null))?null:new cljs.core.Keyword(null,"hud","hud",-1987595891).cljs$core$IFn$_invoke$arity$1(G__46697));
if((G__46697__$1 == null)){
return null;
} else {
return portfolio.ui.components.canvas.render_hud(G__46697__$1);
}
})(),(function (){var G__46698 = data;
var G__46698__$1 = (((G__46698 == null))?null:new cljs.core.Keyword(null,"panel","panel",-558637456).cljs$core$IFn$_invoke$arity$1(G__46698));
if((G__46698__$1 == null)){
return null;
} else {
return (portfolio.ui.components.canvas.CanvasPanel.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.canvas.CanvasPanel.cljs$core$IFn$_invoke$arity$1(G__46698__$1) : portfolio.ui.components.canvas.CanvasPanel.call(null, G__46698__$1));
}
})()], null);
});
var G__46696 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"portfolio.ui.components.canvas/CanvasView",new cljs.core.Keyword(null,"keyfn","keyfn",780060332),new cljs.core.Keyword(null,"id","id",-1388402092)], null);
return (dumdom.core.component.cljs$core$IFn$_invoke$arity$2 ? dumdom.core.component.cljs$core$IFn$_invoke$arity$2(G__46695,G__46696) : dumdom.core.component.call(null, G__46695,G__46696));
})();

//# sourceMappingURL=portfolio.ui.components.canvas.js.map
