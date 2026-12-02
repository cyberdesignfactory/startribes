goog.provide('portfolio.ui.components.canvas');
portfolio.ui.components.canvas.get_iframe = (function portfolio$ui$components$canvas$get_iframe(canvas_el){
var G__45830 = canvas_el;
if((G__45830 == null)){
return null;
} else {
return G__45830.querySelector(".canvas");
}
});
portfolio.ui.components.canvas.get_iframe_document = (function portfolio$ui$components$canvas$get_iframe_document(canvas_el){
var G__45833 = canvas_el;
var G__45833__$1 = (((G__45833 == null))?null:portfolio.ui.components.canvas.get_iframe(G__45833));
var G__45833__$2 = (((G__45833__$1 == null))?null:G__45833__$1.contentWindow);
if((G__45833__$2 == null)){
return null;
} else {
return G__45833__$2.document;
}
});
portfolio.ui.components.canvas.get_iframe_body = (function portfolio$ui$components$canvas$get_iframe_body(canvas_el){
var G__45834 = canvas_el;
var G__45834__$1 = (((G__45834 == null))?null:portfolio.ui.components.canvas.get_iframe_document(G__45834));
if((G__45834__$1 == null)){
return null;
} else {
return G__45834__$1.body;
}
});
portfolio.ui.components.canvas.report_error = (function portfolio$ui$components$canvas$report_error(cause,e,scene){
return portfolio.ui.actions.dispatch.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"report-render-error","report-render-error",-2098634445).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"actions","actions",-812656882).cljs$core$IFn$_invoke$arity$1(scene)),null,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword("action","exception","action/exception",-1254845906),e,new cljs.core.Keyword("action","cause","action/cause",1369441962),cause], null)], 0));
});
portfolio.ui.components.canvas.render_scene = (function portfolio$ui$components$canvas$render_scene(el,p__45837){
var map__45838 = p__45837;
var map__45838__$1 = cljs.core.__destructure_map(map__45838);
var scene = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45838__$1,new cljs.core.Keyword(null,"scene","scene",1523800415));
var tools = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45838__$1,new cljs.core.Keyword(null,"tools","tools",-1241731990));
var opt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45838__$1,new cljs.core.Keyword(null,"opt","opt",-794706369));
var iframe = portfolio.ui.components.canvas.get_iframe(el);
var canvas = (function (){var G__45839 = iframe;
var G__45839__$1 = (((G__45839 == null))?null:G__45839.contentDocument);
if((G__45839__$1 == null)){
return null;
} else {
return G__45839__$1.getElementById("canvas");
}
})();
var error = el.querySelector(".error-container");
if(cljs.core.truth_(error)){
error.parentNode.removeChild(error);

(iframe.style.display = "block");
} else {
}

var seq__45840_46141 = cljs.core.seq(tools);
var chunk__45841_46142 = null;
var count__45842_46143 = (0);
var i__45843_46144 = (0);
while(true){
if((i__45843_46144 < count__45842_46143)){
var tool_46146 = chunk__45841_46142.cljs$core$IIndexed$_nth$arity$2(null, i__45843_46144);
try{portfolio.ui.canvas.protocols.prepare_canvas(tool_46146,el,opt);
}catch (e45895){var e_46148 = e45895;
portfolio.ui.components.canvas.report_error(["Failed to prepare canvas with ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(tool_46146))].join(''),e_46148,scene);
}

var G__46149 = seq__45840_46141;
var G__46150 = chunk__45841_46142;
var G__46151 = count__45842_46143;
var G__46152 = (i__45843_46144 + (1));
seq__45840_46141 = G__46149;
chunk__45841_46142 = G__46150;
count__45842_46143 = G__46151;
i__45843_46144 = G__46152;
continue;
} else {
var temp__5823__auto___46153 = cljs.core.seq(seq__45840_46141);
if(temp__5823__auto___46153){
var seq__45840_46154__$1 = temp__5823__auto___46153;
if(cljs.core.chunked_seq_QMARK_(seq__45840_46154__$1)){
var c__5525__auto___46155 = cljs.core.chunk_first(seq__45840_46154__$1);
var G__46156 = cljs.core.chunk_rest(seq__45840_46154__$1);
var G__46157 = c__5525__auto___46155;
var G__46158 = cljs.core.count(c__5525__auto___46155);
var G__46159 = (0);
seq__45840_46141 = G__46156;
chunk__45841_46142 = G__46157;
count__45842_46143 = G__46158;
i__45843_46144 = G__46159;
continue;
} else {
var tool_46160 = cljs.core.first(seq__45840_46154__$1);
try{portfolio.ui.canvas.protocols.prepare_canvas(tool_46160,el,opt);
}catch (e45946){var e_46161 = e45946;
portfolio.ui.components.canvas.report_error(["Failed to prepare canvas with ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(tool_46160))].join(''),e_46161,scene);
}

var G__46162 = cljs.core.next(seq__45840_46154__$1);
var G__46163 = null;
var G__46164 = (0);
var G__46165 = (0);
seq__45840_46141 = G__46162;
chunk__45841_46142 = G__46163;
count__45842_46143 = G__46164;
i__45843_46144 = G__46165;
continue;
}
} else {
}
}
break;
}

try{portfolio.adapter.render_component(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(scene,new cljs.core.Keyword(null,"component","component",1555936782),(function (){var fexpr__45956 = new cljs.core.Keyword(null,"component-fn","component-fn",-266012750).cljs$core$IFn$_invoke$arity$1(scene);
return (fexpr__45956.cljs$core$IFn$_invoke$arity$0 ? fexpr__45956.cljs$core$IFn$_invoke$arity$0() : fexpr__45956.call(null, ));
})()),canvas);

return setTimeout((function (){
var seq__45958_46166 = cljs.core.seq(tools);
var chunk__45959_46167 = null;
var count__45960_46168 = (0);
var i__45961_46169 = (0);
while(true){
if((i__45961_46169 < count__45960_46168)){
var tool_46173 = chunk__45959_46167.cljs$core$IIndexed$_nth$arity$2(null, i__45961_46169);
try{portfolio.ui.canvas.protocols.finalize_canvas(tool_46173,el,opt);
}catch (e46003){var e_46174 = e46003;
portfolio.ui.components.canvas.report_error(["Failed to finalize canvas with ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(tool_46173))].join(''),e_46174,scene);
}

var G__46175 = seq__45958_46166;
var G__46176 = chunk__45959_46167;
var G__46177 = count__45960_46168;
var G__46178 = (i__45961_46169 + (1));
seq__45958_46166 = G__46175;
chunk__45959_46167 = G__46176;
count__45960_46168 = G__46177;
i__45961_46169 = G__46178;
continue;
} else {
var temp__5823__auto___46179 = cljs.core.seq(seq__45958_46166);
if(temp__5823__auto___46179){
var seq__45958_46180__$1 = temp__5823__auto___46179;
if(cljs.core.chunked_seq_QMARK_(seq__45958_46180__$1)){
var c__5525__auto___46181 = cljs.core.chunk_first(seq__45958_46180__$1);
var G__46182 = cljs.core.chunk_rest(seq__45958_46180__$1);
var G__46183 = c__5525__auto___46181;
var G__46184 = cljs.core.count(c__5525__auto___46181);
var G__46185 = (0);
seq__45958_46166 = G__46182;
chunk__45959_46167 = G__46183;
count__45960_46168 = G__46184;
i__45961_46169 = G__46185;
continue;
} else {
var tool_46186 = cljs.core.first(seq__45958_46180__$1);
try{portfolio.ui.canvas.protocols.finalize_canvas(tool_46186,el,opt);
}catch (e46005){var e_46187 = e46005;
portfolio.ui.components.canvas.report_error(["Failed to finalize canvas with ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(tool_46186))].join(''),e_46187,scene);
}

var G__46189 = cljs.core.next(seq__45958_46180__$1);
var G__46190 = null;
var G__46191 = (0);
var G__46192 = (0);
seq__45958_46166 = G__46189;
chunk__45959_46167 = G__46190;
count__45960_46168 = G__46191;
i__45961_46169 = G__46192;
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
}catch (e45950){var e = e45950;
return portfolio.ui.components.canvas.report_error(["Failed to render ",["'",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(scene)),"'"].join('')].join(''),e,scene);
}});
portfolio.ui.components.canvas.on_mounted = (function portfolio$ui$components$canvas$on_mounted(el,f){
if(cljs.core.truth_((function (){var G__46006 = el;
var G__46006__$1 = (((G__46006 == null))?null:G__46006.contentDocument);
if((G__46006__$1 == null)){
return null;
} else {
return G__46006__$1.getElementById("canvas");
}
})())){
return (f.cljs$core$IFn$_invoke$arity$0 ? f.cljs$core$IFn$_invoke$arity$0() : f.call(null, ));
} else {
return el.addEventListener("load",(function (_){
var doc = el.contentDocument;
(doc.documentElement.style.height = "auto");

if(cljs.core.truth_(doc.getElementById("canvas"))){
} else {
var el_46196__$1 = doc.createElement("div");
(el_46196__$1.id = "canvas");

doc.body.appendChild(el_46196__$1);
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

var seq__46025_46201 = cljs.core.seq(new cljs.core.Keyword(null,"css-paths","css-paths",582305563).cljs$core$IFn$_invoke$arity$1(data));
var chunk__46026_46202 = null;
var count__46027_46203 = (0);
var i__46028_46204 = (0);
while(true){
if((i__46028_46204 < count__46027_46203)){
var path_46242 = chunk__46026_46202.cljs$core$IIndexed$_nth$arity$2(null, i__46028_46204);
var link_46243 = document.createElement("link");
(link_46243.rel = "stylesheet");

(link_46243.type = "text/css");

(link_46243.href = path_46242);

link_46243.addEventListener("load",((function (seq__46025_46201,chunk__46026_46202,count__46027_46203,i__46028_46204,link_46243,path_46242,iframe,document__$1,head,loaded,target_n,try_complete){
return (function (_){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(loaded,cljs.core.inc);

return try_complete();
});})(seq__46025_46201,chunk__46026_46202,count__46027_46203,i__46028_46204,link_46243,path_46242,iframe,document__$1,head,loaded,target_n,try_complete))
);

head.appendChild(link_46243);


var G__46245 = seq__46025_46201;
var G__46246 = chunk__46026_46202;
var G__46247 = count__46027_46203;
var G__46248 = (i__46028_46204 + (1));
seq__46025_46201 = G__46245;
chunk__46026_46202 = G__46246;
count__46027_46203 = G__46247;
i__46028_46204 = G__46248;
continue;
} else {
var temp__5823__auto___46249 = cljs.core.seq(seq__46025_46201);
if(temp__5823__auto___46249){
var seq__46025_46250__$1 = temp__5823__auto___46249;
if(cljs.core.chunked_seq_QMARK_(seq__46025_46250__$1)){
var c__5525__auto___46251 = cljs.core.chunk_first(seq__46025_46250__$1);
var G__46252 = cljs.core.chunk_rest(seq__46025_46250__$1);
var G__46253 = c__5525__auto___46251;
var G__46254 = cljs.core.count(c__5525__auto___46251);
var G__46255 = (0);
seq__46025_46201 = G__46252;
chunk__46026_46202 = G__46253;
count__46027_46203 = G__46254;
i__46028_46204 = G__46255;
continue;
} else {
var path_46256 = cljs.core.first(seq__46025_46250__$1);
var link_46257 = document.createElement("link");
(link_46257.rel = "stylesheet");

(link_46257.type = "text/css");

(link_46257.href = path_46256);

link_46257.addEventListener("load",((function (seq__46025_46201,chunk__46026_46202,count__46027_46203,i__46028_46204,link_46257,path_46256,seq__46025_46250__$1,temp__5823__auto___46249,iframe,document__$1,head,loaded,target_n,try_complete){
return (function (_){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(loaded,cljs.core.inc);

return try_complete();
});})(seq__46025_46201,chunk__46026_46202,count__46027_46203,i__46028_46204,link_46257,path_46256,seq__46025_46250__$1,temp__5823__auto___46249,iframe,document__$1,head,loaded,target_n,try_complete))
);

head.appendChild(link_46257);


var G__46258 = cljs.core.next(seq__46025_46250__$1);
var G__46259 = null;
var G__46260 = (0);
var G__46261 = (0);
seq__46025_46201 = G__46258;
chunk__46026_46202 = G__46259;
count__46027_46203 = G__46260;
i__46028_46204 = G__46261;
continue;
}
} else {
}
}
break;
}

var seq__46029_46262 = cljs.core.seq(new cljs.core.Keyword(null,"script-paths","script-paths",1124171898).cljs$core$IFn$_invoke$arity$1(data));
var chunk__46030_46263 = null;
var count__46031_46264 = (0);
var i__46032_46265 = (0);
while(true){
if((i__46032_46265 < count__46031_46264)){
var path_46270 = chunk__46030_46263.cljs$core$IIndexed$_nth$arity$2(null, i__46032_46265);
var link_46271 = document.createElement("script");
(link_46271.type = "text/javascript");

(link_46271.src = path_46270);

link_46271.addEventListener("load",((function (seq__46029_46262,chunk__46030_46263,count__46031_46264,i__46032_46265,link_46271,path_46270,iframe,document__$1,head,loaded,target_n,try_complete){
return (function (_){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(loaded,cljs.core.inc);

return try_complete();
});})(seq__46029_46262,chunk__46030_46263,count__46031_46264,i__46032_46265,link_46271,path_46270,iframe,document__$1,head,loaded,target_n,try_complete))
);

head.appendChild(link_46271);


var G__46272 = seq__46029_46262;
var G__46273 = chunk__46030_46263;
var G__46274 = count__46031_46264;
var G__46275 = (i__46032_46265 + (1));
seq__46029_46262 = G__46272;
chunk__46030_46263 = G__46273;
count__46031_46264 = G__46274;
i__46032_46265 = G__46275;
continue;
} else {
var temp__5823__auto___46276 = cljs.core.seq(seq__46029_46262);
if(temp__5823__auto___46276){
var seq__46029_46277__$1 = temp__5823__auto___46276;
if(cljs.core.chunked_seq_QMARK_(seq__46029_46277__$1)){
var c__5525__auto___46278 = cljs.core.chunk_first(seq__46029_46277__$1);
var G__46279 = cljs.core.chunk_rest(seq__46029_46277__$1);
var G__46280 = c__5525__auto___46278;
var G__46281 = cljs.core.count(c__5525__auto___46278);
var G__46282 = (0);
seq__46029_46262 = G__46279;
chunk__46030_46263 = G__46280;
count__46031_46264 = G__46281;
i__46032_46265 = G__46282;
continue;
} else {
var path_46283 = cljs.core.first(seq__46029_46277__$1);
var link_46284 = document.createElement("script");
(link_46284.type = "text/javascript");

(link_46284.src = path_46283);

link_46284.addEventListener("load",((function (seq__46029_46262,chunk__46030_46263,count__46031_46264,i__46032_46265,link_46284,path_46283,seq__46029_46277__$1,temp__5823__auto___46276,iframe,document__$1,head,loaded,target_n,try_complete){
return (function (_){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(loaded,cljs.core.inc);

return try_complete();
});})(seq__46029_46262,chunk__46030_46263,count__46031_46264,i__46032_46265,link_46284,path_46283,seq__46029_46277__$1,temp__5823__auto___46276,iframe,document__$1,head,loaded,target_n,try_complete))
);

head.appendChild(link_46284);


var G__46288 = cljs.core.next(seq__46029_46277__$1);
var G__46289 = null;
var G__46290 = (0);
var G__46291 = (0);
seq__46029_46262 = G__46288;
chunk__46030_46263 = G__46289;
count__46031_46264 = G__46290;
i__46032_46265 = G__46291;
continue;
}
} else {
}
}
break;
}

var vec__46033 = new cljs.core.Keyword("viewport","padding","viewport/padding",-1583726021).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"opt","opt",-794706369).cljs$core$IFn$_invoke$arity$1(data));
var t = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46033,(0),null);
var r = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46033,(1),null);
var b = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46033,(2),null);
var l = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46033,(3),null);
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
portfolio.ui.components.canvas.get_rendered_data = (function portfolio$ui$components$canvas$get_rendered_data(p__46036){
var map__46037 = p__46036;
var map__46037__$1 = cljs.core.__destructure_map(map__46037);
var scene = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46037__$1,new cljs.core.Keyword(null,"scene","scene",1523800415));
var opt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46037__$1,new cljs.core.Keyword(null,"opt","opt",-794706369));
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
portfolio.ui.components.canvas.Canvas = (function (){var G__46040 = (function (data){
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
var G__46041 = new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"name","name",1843675177),"portfolio.ui.components.canvas/Canvas",new cljs.core.Keyword(null,"keyfn","keyfn",780060332),(function (p__46050){
var map__46051 = p__46050;
var map__46051__$1 = cljs.core.__destructure_map(map__46051);
var css_paths = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46051__$1,new cljs.core.Keyword(null,"css-paths","css-paths",582305563));
var script_paths = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46051__$1,new cljs.core.Keyword(null,"script-paths","script-paths",1124171898));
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
return (dumdom.core.component.cljs$core$IFn$_invoke$arity$2 ? dumdom.core.component.cljs$core$IFn$_invoke$arity$2(G__46040,G__46041) : dumdom.core.component.call(null, G__46040,G__46041));
})();
/**
 * 
 */
portfolio.ui.components.canvas.Toolbar = (function (){var G__46053 = (function (p__46055){
var map__46056 = p__46055;
var map__46056__$1 = cljs.core.__destructure_map(map__46056);
var buttons = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46056__$1,new cljs.core.Keyword(null,"buttons","buttons",-1953831197));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"nav","nav",719540477),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"color","color",1011675173),new cljs.core.Keyword(null,"min-height","min-height",398480837),new cljs.core.Keyword(null,"background","background",-863952629),new cljs.core.Keyword(null,"padding-right","padding-right",-1250249681),new cljs.core.Keyword(null,"padding-left","padding-left",-1180879053),new cljs.core.Keyword(null,"justify-content","justify-content",-1990475787),new cljs.core.Keyword(null,"gap","gap",80255254),new cljs.core.Keyword(null,"display","display",242065432),new cljs.core.Keyword(null,"border-bottom","border-bottom",2110948415)],["var(--fg)",(48),"var(--bg)",(20),(20),"space-between",(10),"flex","1px solid var(--separator)"])], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"align-items","align-items",-267946462),"center",new cljs.core.Keyword(null,"gap","gap",80255254),(10)], null)], null),(function (){var iter__5480__auto__ = (function portfolio$ui$components$canvas$iter__46057(s__46058){
return (new cljs.core.LazySeq(null,(function (){
var s__46058__$1 = s__46058;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__46058__$1);
if(temp__5823__auto__){
var s__46058__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__46058__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__46058__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__46060 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__46059 = (0);
while(true){
if((i__46059 < size__5479__auto__)){
var tool = cljs.core._nth(c__5478__auto__,i__46059);
cljs.core.chunk_append(b__46060,portfolio.ui.canvas.protocols.render_toolbar_button(tool));

var G__46333 = (i__46059 + (1));
i__46059 = G__46333;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__46060),portfolio$ui$components$canvas$iter__46057(cljs.core.chunk_rest(s__46058__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__46060),null);
}
} else {
var tool = cljs.core.first(s__46058__$2);
return cljs.core.cons(portfolio.ui.canvas.protocols.render_toolbar_button(tool),portfolio$ui$components$canvas$iter__46057(cljs.core.rest(s__46058__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"right","right",-452581833),null], null), null),new cljs.core.Keyword(null,"align","align",1964212802)),buttons));
})()], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"align-items","align-items",-267946462),"center",new cljs.core.Keyword(null,"gap","gap",80255254),(10)], null)], null),(function (){var iter__5480__auto__ = (function portfolio$ui$components$canvas$iter__46071(s__46073){
return (new cljs.core.LazySeq(null,(function (){
var s__46073__$1 = s__46073;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__46073__$1);
if(temp__5823__auto__){
var s__46073__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__46073__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__46073__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__46075 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__46074 = (0);
while(true){
if((i__46074 < size__5479__auto__)){
var tool = cljs.core._nth(c__5478__auto__,i__46074);
cljs.core.chunk_append(b__46075,portfolio.ui.canvas.protocols.render_toolbar_button(tool));

var G__46335 = (i__46074 + (1));
i__46074 = G__46335;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__46075),portfolio$ui$components$canvas$iter__46071(cljs.core.chunk_rest(s__46073__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__46075),null);
}
} else {
var tool = cljs.core.first(s__46073__$2);
return cljs.core.cons(portfolio.ui.canvas.protocols.render_toolbar_button(tool),portfolio$ui$components$canvas$iter__46071(cljs.core.rest(s__46073__$2)));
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
var G__46054 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"name","name",1843675177),"portfolio.ui.components.canvas/Toolbar"], null);
return (dumdom.core.component.cljs$core$IFn$_invoke$arity$2 ? dumdom.core.component.cljs$core$IFn$_invoke$arity$2(G__46053,G__46054) : dumdom.core.component.call(null, G__46053,G__46054));
})();
/**
 * 
 */
portfolio.ui.components.canvas.CanvasPanel = (function (){var G__46083 = (function (data){
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"border-top","border-top",-158897573),"1px solid #ccc",new cljs.core.Keyword(null,"background","background",-863952629),"#ffffff",new cljs.core.Keyword(null,"height","height",1025178622),(cljs.core.truth_(new cljs.core.Keyword(null,"minimized?","minimized?",1807883709).cljs$core$IFn$_invoke$arity$1(data))?"40px":"30%"),new cljs.core.Keyword(null,"transition","transition",765692007),"height 0.25s",new cljs.core.Keyword(null,"position","position",-2011731912),"relative"], null)], null),(function (){var temp__5823__auto__ = new cljs.core.Keyword(null,"button","button",1456579943).cljs$core$IFn$_invoke$arity$1(data);
if(cljs.core.truth_(temp__5823__auto__)){
var button = temp__5823__auto__;
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"position","position",-2011731912),"absolute",new cljs.core.Keyword(null,"right","right",-452581833),(20),new cljs.core.Keyword(null,"top","top",-1856271961),(10)], null)], null),(portfolio.ui.components.triangle.TriangleButton.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.triangle.TriangleButton.cljs$core$IFn$_invoke$arity$1(button) : portfolio.ui.components.triangle.TriangleButton.call(null, button))], null);
} else {
return null;
}
})(),(portfolio.ui.components.tab_bar.TabBar.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.tab_bar.TabBar.cljs$core$IFn$_invoke$arity$1(data) : portfolio.ui.components.tab_bar.TabBar.call(null, data)),(function (){var G__46085 = data;
var G__46085__$1 = (((G__46085 == null))?null:new cljs.core.Keyword(null,"content","content",15833224).cljs$core$IFn$_invoke$arity$1(G__46085));
if((G__46085__$1 == null)){
return null;
} else {
return portfolio.ui.view.render_view(G__46085__$1);
}
})()], null);
});
var G__46084 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"name","name",1843675177),"portfolio.ui.components.canvas/CanvasPanel"], null);
return (dumdom.core.component.cljs$core$IFn$_invoke$arity$2 ? dumdom.core.component.cljs$core$IFn$_invoke$arity$2(G__46083,G__46084) : dumdom.core.component.call(null, G__46083,G__46084));
})();
/**
 * 
 */
portfolio.ui.components.canvas.CanvasHeader = (function (){var G__46086 = (function (p__46088){
var map__46089 = p__46088;
var map__46089__$1 = cljs.core.__destructure_map(map__46089);
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46089__$1,new cljs.core.Keyword(null,"title","title",636505583));
var url = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46089__$1,new cljs.core.Keyword(null,"url","url",276297046));
var description = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46089__$1,new cljs.core.Keyword(null,"description","description",-1428560544));
var code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46089__$1,new cljs.core.Keyword(null,"code","code",1586293142));
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"margin","margin",-995903681),"20px"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2.h3","h2.h3",132008135),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),((cljs.core.empty_QMARK_(description))?null:new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"margin","margin",-995903681),"0 0 10px"], null))], null),(cljs.core.truth_(url)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"href","href",-793805698),url], null),title], null):title)], null),((cljs.core.empty_QMARK_(description))?null:(function (){var G__46090 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"markdown","markdown",1227225089),description,new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Keyword(null,"p","p",151049309)], null);
return (portfolio.ui.components.markdown.Markdown.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.markdown.Markdown.cljs$core$IFn$_invoke$arity$1(G__46090) : portfolio.ui.components.markdown.Markdown.call(null, G__46090));
})()),((cljs.core.empty_QMARK_(code))?null:new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"margin","margin",-995903681),"20px 0"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3.h4","h3.h4",122011178),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"margin","margin",-995903681),"10px 0"], null)], null),"Scene code"], null),(function (){var G__46091 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"code","code",1586293142),code], null);
return (portfolio.ui.components.code.Code.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.code.Code.cljs$core$IFn$_invoke$arity$1(G__46091) : portfolio.ui.components.code.Code.call(null, G__46091));
})()], null))], null);
});
var G__46087 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"portfolio.ui.components.canvas/CanvasHeader",new cljs.core.Keyword(null,"keyfn","keyfn",780060332),new cljs.core.Keyword(null,"title","title",636505583)], null);
return (dumdom.core.component.cljs$core$IFn$_invoke$arity$2 ? dumdom.core.component.cljs$core$IFn$_invoke$arity$2(G__46086,G__46087) : dumdom.core.component.call(null, G__46086,G__46087));
})();
portfolio.ui.components.canvas.render_canvas = (function portfolio$ui$components$canvas$render_canvas(data){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.canvas-wrapper","div.canvas-wrapper",77954480),cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.truth_(cljs.core.not_empty(cljs.core.select_keys(data,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"description","description",-1428560544),new cljs.core.Keyword(null,"code","code",1586293142)], null))))?(portfolio.ui.components.canvas.CanvasHeader.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.canvas.CanvasHeader.cljs$core$IFn$_invoke$arity$1(data) : portfolio.ui.components.canvas.CanvasHeader.call(null, data)):null),(cljs.core.truth_(new cljs.core.Keyword(null,"scene","scene",1523800415).cljs$core$IFn$_invoke$arity$1(data))?(cljs.core.truth_((function (){var or__5002__auto__ = cljs.core.not(new cljs.core.Keyword(null,"component-fn","component-fn",-266012750).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"scene","scene",1523800415).cljs$core$IFn$_invoke$arity$1(data)));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"scene","scene",1523800415).cljs$core$IFn$_invoke$arity$1(data));
}
})())?(function (){var G__46092 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"scene","scene",1523800415).cljs$core$IFn$_invoke$arity$1(data));
return (portfolio.ui.components.error.Error.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.error.Error.cljs$core$IFn$_invoke$arity$1(G__46092) : portfolio.ui.components.error.Error.call(null, G__46092));
})():(portfolio.ui.components.canvas.Canvas.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.canvas.Canvas.cljs$core$IFn$_invoke$arity$1(data) : portfolio.ui.components.canvas.Canvas.call(null, data))):null)], null))], null);
});
portfolio.ui.components.canvas.direction = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"rows","rows",850049680),"column",new cljs.core.Keyword(null,"cols","cols",-1914801295),"row"], null);
/**
 * 
 */
portfolio.ui.components.canvas.WrappedMenuBar = (function (){var G__46093 = (function (menu_bar){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"background","background",-863952629),"var(--bg)",new cljs.core.Keyword(null,"color","color",1011675173),"var(--fg)",new cljs.core.Keyword(null,"padding","padding",1660304693),"10px 20px"], null)], null),(function (){var G__46095 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(menu_bar,new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"small","small",2133478704));
return (portfolio.ui.components.menu_bar.MenuBar.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.menu_bar.MenuBar.cljs$core$IFn$_invoke$arity$1(G__46095) : portfolio.ui.components.menu_bar.MenuBar.call(null, G__46095));
})()], null);
});
var G__46094 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"name","name",1843675177),"portfolio.ui.components.canvas/WrappedMenuBar"], null);
return (dumdom.core.component.cljs$core$IFn$_invoke$arity$2 ? dumdom.core.component.cljs$core$IFn$_invoke$arity$2(G__46093,G__46094) : dumdom.core.component.call(null, G__46093,G__46094));
})();
portfolio.ui.components.canvas.get_grid_styles = (function portfolio$ui$components$canvas$get_grid_styles(data){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"position","position",-2011731912),"absolute",new cljs.core.Keyword(null,"overflow","overflow",2058931880),"hidden"], null),(cljs.core.truth_(new cljs.core.Keyword(null,"height","height",1025178622).cljs$core$IFn$_invoke$arity$1(data))?new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"left","left",-399115937),(0),new cljs.core.Keyword(null,"right","right",-452581833),(0),new cljs.core.Keyword(null,"top","top",-1856271961),new cljs.core.Keyword(null,"offset","offset",296498311).cljs$core$IFn$_invoke$arity$1(data),new cljs.core.Keyword(null,"height","height",1025178622),new cljs.core.Keyword(null,"height","height",1025178622).cljs$core$IFn$_invoke$arity$1(data)], null):new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"top","top",-1856271961),(0),new cljs.core.Keyword(null,"bottom","bottom",-1550509018),(0),new cljs.core.Keyword(null,"left","left",-399115937),new cljs.core.Keyword(null,"offset","offset",296498311).cljs$core$IFn$_invoke$arity$1(data),new cljs.core.Keyword(null,"width","width",-384071477),new cljs.core.Keyword(null,"width","width",-384071477).cljs$core$IFn$_invoke$arity$1(data)], null)));
});
portfolio.ui.components.canvas.touch_x = (function portfolio$ui$components$canvas$touch_x(e){
var or__5002__auto__ = (function (){var G__46096 = e;
var G__46096__$1 = (((G__46096 == null))?null:G__46096.changedTouches);
var G__46096__$2 = (((G__46096__$1 == null))?null:(G__46096__$1[(0)]));
if((G__46096__$2 == null)){
return null;
} else {
return G__46096__$2.screenX;
}
})();
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return e.screenX;
}
});
portfolio.ui.components.canvas.touch_y = (function portfolio$ui$components$canvas$touch_y(e){
var or__5002__auto__ = (function (){var G__46097 = e;
var G__46097__$1 = (((G__46097 == null))?null:G__46097.changedTouches);
var G__46097__$2 = (((G__46097__$1 == null))?null:(G__46097__$1[(0)]));
if((G__46097__$2 == null)){
return null;
} else {
return G__46097__$2.screenY;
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
portfolio.ui.components.canvas.Handle = (function (){var G__46098 = (function (p__46100){
var map__46101 = p__46100;
var map__46101__$1 = cljs.core.__destructure_map(map__46101);
var kind = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46101__$1,new cljs.core.Keyword(null,"kind","kind",-717265803));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.draggable","div.draggable",-249226727),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"horizontal","horizontal",2062109475),kind))?new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"border-bottom","border-bottom",2110948415),"3px solid var(--hard-separator)",new cljs.core.Keyword(null,"padding-top","padding-top",1929675955),(30),new cljs.core.Keyword(null,"position","position",-2011731912),"absolute",new cljs.core.Keyword(null,"bottom","bottom",-1550509018),(0),new cljs.core.Keyword(null,"left","left",-399115937),(0),new cljs.core.Keyword(null,"right","right",-452581833),(0)], null):new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"position","position",-2011731912),"absolute",new cljs.core.Keyword(null,"border-right","border-right",-668932860),"3px solid var(--hard-separator)",new cljs.core.Keyword(null,"padding-left","padding-left",-1180879053),(20),new cljs.core.Keyword(null,"right","right",-452581833),(0),new cljs.core.Keyword(null,"top","top",-1856271961),(0),new cljs.core.Keyword(null,"bottom","bottom",-1550509018),(0)], null))], null)], null);
});
var G__46099 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"portfolio.ui.components.canvas/Handle",new cljs.core.Keyword(null,"on-mount","on-mount",-1236735840),(function (el,props){
var state = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var f = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"horizontal","horizontal",2062109475),new cljs.core.Keyword(null,"kind","kind",-717265803).cljs$core$IFn$_invoke$arity$1(props)))?portfolio.ui.components.canvas.touch_y:portfolio.ui.components.canvas.touch_x);
var container = el.parentNode;
el.addEventListener("mousedown",(function (e){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(state,cljs.core.assoc,new cljs.core.Keyword(null,"dragging?","dragging?",-995941410),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"start","start",-355208981),(f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(e) : f.call(null, e)),new cljs.core.Keyword(null,"dim","dim",-497244536),portfolio.ui.components.canvas.get_dim(props,container),new cljs.core.Keyword(null,"neighbour-dim","neighbour-dim",33598256),portfolio.ui.components.canvas.get_dim(props,portfolio.ui.components.canvas.get_neighbour(container))], 0));

e.preventDefault();

return el.classList.add("dragging");
}));

document.body.addEventListener("mousemove",(function (e){
var map__46110 = cljs.core.deref(state);
var map__46110__$1 = cljs.core.__destructure_map(map__46110);
var dragging_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46110__$1,new cljs.core.Keyword(null,"dragging?","dragging?",-995941410));
var start = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46110__$1,new cljs.core.Keyword(null,"start","start",-355208981));
var dim = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46110__$1,new cljs.core.Keyword(null,"dim","dim",-497244536));
var neighbour_dim = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46110__$1,new cljs.core.Keyword(null,"neighbour-dim","neighbour-dim",33598256));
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
return (dumdom.core.component.cljs$core$IFn$_invoke$arity$2 ? dumdom.core.component.cljs$core$IFn$_invoke$arity$2(G__46098,G__46099) : dumdom.core.component.call(null, G__46098,G__46099));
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
portfolio.ui.components.canvas.Pane = (function (){var G__46114 = (function (p__46116){
var map__46117 = p__46116;
var map__46117__$1 = cljs.core.__destructure_map(map__46117);
var data = map__46117__$1;
var canvases = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46117__$1,new cljs.core.Keyword(null,"canvases","canvases",-441653731));
var description = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46117__$1,new cljs.core.Keyword(null,"description","description",-1428560544));
var browser = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46117__$1,new cljs.core.Keyword(null,"browser","browser",828191719));
var background = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46117__$1,new cljs.core.Keyword(null,"background","background",-863952629));
var menu_bar = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46117__$1,new cljs.core.Keyword(null,"menu-bar","menu-bar",-1688157683));
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46117__$1,new cljs.core.Keyword(null,"title","title",636505583));
var handle = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46117__$1,new cljs.core.Keyword(null,"handle","handle",1538948854));
var toolbar = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46117__$1,new cljs.core.Keyword(null,"toolbar","toolbar",-1172789065));
var class_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46117__$1,new cljs.core.Keyword(null,"class-name","class-name",945142584));
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.pane","div.pane",24297878),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),cljs.core.into.cljs$core$IFn$_invoke$arity$2(portfolio.ui.components.canvas.get_grid_styles(data),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"min-height","min-height",398480837),"100%",new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"flex-direction","flex-direction",364609438),"column"], null))], null),(function (){var G__46118 = toolbar;
if((G__46118 == null)){
return null;
} else {
return (portfolio.ui.components.canvas.Toolbar.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.canvas.Toolbar.cljs$core$IFn$_invoke$arity$1(G__46118) : portfolio.ui.components.canvas.Toolbar.call(null, G__46118));
}
})(),(function (){var G__46119 = menu_bar;
if((G__46119 == null)){
return null;
} else {
return (portfolio.ui.components.canvas.WrappedMenuBar.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.canvas.WrappedMenuBar.cljs$core$IFn$_invoke$arity$1(G__46119) : portfolio.ui.components.canvas.WrappedMenuBar.call(null, G__46119));
}
})(),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"style","style",-496642736),cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"overflow","overflow",2058931880),"auto",new cljs.core.Keyword(null,"flex-grow","flex-grow",1865160747),(1),new cljs.core.Keyword(null,"transition","transition",765692007),"background 0.15s",new cljs.core.Keyword(null,"background","background",-863952629),background], null)], 0)),new cljs.core.Keyword(null,"class","class",-2030961996),(cljs.core.truth_(new cljs.core.Keyword(null,"items","items",1031954938).cljs$core$IFn$_invoke$arity$1(browser))?new cljs.core.Keyword(null,"dark","dark",1818973999):class_name)], null),(cljs.core.truth_(new cljs.core.Keyword(null,"items","items",1031954938).cljs$core$IFn$_invoke$arity$1(browser))?(portfolio.ui.components.browser.Browser.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.browser.Browser.cljs$core$IFn$_invoke$arity$1(browser) : portfolio.ui.components.browser.Browser.call(null, browser)):null),(cljs.core.truth_((function (){var or__5002__auto__ = title;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return description;
}
})())?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"margin","margin",-995903681),"20px"], null)], null),(cljs.core.truth_(title)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1.h1","h1.h1",-1010377955),title], null):null),(cljs.core.truth_(description)?(function (){var G__46125 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"markdown","markdown",1227225089),description], null);
return (portfolio.ui.components.markdown.Markdown.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.markdown.Markdown.cljs$core$IFn$_invoke$arity$1(G__46125) : portfolio.ui.components.markdown.Markdown.call(null, G__46125));
})():null)], null):null),((cljs.core.seq(canvases))?cljs.core.map.cljs$core$IFn$_invoke$arity$2(portfolio.ui.components.canvas.render_canvas,canvases):null)], null),(function (){var G__46127 = handle;
if((G__46127 == null)){
return null;
} else {
return (portfolio.ui.components.canvas.Handle.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.canvas.Handle.cljs$core$IFn$_invoke$arity$1(G__46127) : portfolio.ui.components.canvas.Handle.call(null, G__46127));
}
})()], null);
});
var G__46115 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"portfolio.ui.components.canvas/Pane",new cljs.core.Keyword(null,"keyfn","keyfn",780060332),new cljs.core.Keyword(null,"id","id",-1388402092)], null);
return (dumdom.core.component.cljs$core$IFn$_invoke$arity$2 ? dumdom.core.component.cljs$core$IFn$_invoke$arity$2(G__46114,G__46115) : dumdom.core.component.call(null, G__46114,G__46115));
})();
portfolio.ui.components.canvas.render_layout = (function portfolio$ui$components$canvas$render_layout(data){
if(cljs.core.truth_((function (){var G__46129 = new cljs.core.Keyword(null,"kind","kind",-717265803).cljs$core$IFn$_invoke$arity$1(data);
var fexpr__46128 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"rows","rows",850049680),null,new cljs.core.Keyword(null,"cols","cols",-1914801295),null], null), null);
return (fexpr__46128.cljs$core$IFn$_invoke$arity$1 ? fexpr__46128.cljs$core$IFn$_invoke$arity$1(G__46129) : fexpr__46128.call(null, G__46129));
})())){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"style","style",-496642736),portfolio.ui.components.canvas.get_grid_styles(data),new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.Keyword(null,"kind","kind",-717265803).cljs$core$IFn$_invoke$arity$1(data)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$2(portfolio.ui.components.canvas.render_layout,new cljs.core.Keyword(null,"xs","xs",649443341).cljs$core$IFn$_invoke$arity$1(data)),(function (){var G__46130 = new cljs.core.Keyword(null,"handle","handle",1538948854).cljs$core$IFn$_invoke$arity$1(data);
if((G__46130 == null)){
return null;
} else {
return (portfolio.ui.components.canvas.Handle.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.canvas.Handle.cljs$core$IFn$_invoke$arity$1(G__46130) : portfolio.ui.components.canvas.Handle.call(null, G__46130));
}
})()], null);
} else {
return (portfolio.ui.components.canvas.Pane.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.canvas.Pane.cljs$core$IFn$_invoke$arity$1(data) : portfolio.ui.components.canvas.Pane.call(null, data));
}
});
/**
 * 
 */
portfolio.ui.components.canvas.CanvasView = (function (){var G__46131 = (function (data){
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"flex-grow","flex-grow",1865160747),(1),new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"flex-direction","flex-direction",364609438),"column"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"flex-grow","flex-grow",1865160747),(1),new cljs.core.Keyword(null,"position","position",-2011731912),"relative"], null)], null),portfolio.ui.components.canvas.render_layout(data)], null),(function (){var G__46133 = data;
var G__46133__$1 = (((G__46133 == null))?null:new cljs.core.Keyword(null,"hud","hud",-1987595891).cljs$core$IFn$_invoke$arity$1(G__46133));
if((G__46133__$1 == null)){
return null;
} else {
return portfolio.ui.components.canvas.render_hud(G__46133__$1);
}
})(),(function (){var G__46134 = data;
var G__46134__$1 = (((G__46134 == null))?null:new cljs.core.Keyword(null,"panel","panel",-558637456).cljs$core$IFn$_invoke$arity$1(G__46134));
if((G__46134__$1 == null)){
return null;
} else {
return (portfolio.ui.components.canvas.CanvasPanel.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.canvas.CanvasPanel.cljs$core$IFn$_invoke$arity$1(G__46134__$1) : portfolio.ui.components.canvas.CanvasPanel.call(null, G__46134__$1));
}
})()], null);
});
var G__46132 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"portfolio.ui.components.canvas/CanvasView",new cljs.core.Keyword(null,"keyfn","keyfn",780060332),new cljs.core.Keyword(null,"id","id",-1388402092)], null);
return (dumdom.core.component.cljs$core$IFn$_invoke$arity$2 ? dumdom.core.component.cljs$core$IFn$_invoke$arity$2(G__46131,G__46132) : dumdom.core.component.call(null, G__46131,G__46132));
})();

//# sourceMappingURL=portfolio.ui.components.canvas.js.map
