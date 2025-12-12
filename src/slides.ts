export interface SlideData {
    title: string;
    story: string;
    jsCode: string;
    structure: string;
    output: string;
    notes?: string;
}

export const slides: SlideData[] = [
    {
        title: "0. What is the DOM? 🎯",
        story: "The DOM (Document Object Model) is a programming interface specification that represents your HTML document as a tree of objects. Each HTML element becomes a node in this tree, and you can access and manipulate these nodes with JavaScript. The DOM is defined in WebIDL and implemented by browsers in C++/Rust, exposed to JavaScript via bindings. Think of it as the browser's way of turning static HTML into a living, interactive structure that your code can talk to.",
        jsCode: String.raw`const el = document.createElement('div');
el.innerHTML = 'Hello<span>World</span>';
console.log(el.childNodes);`,
        structure: String.raw`// What the DOM is:
interface Document {
  // The DOM is a tree structure
  documentElement: Element;  // <html> root
  body: HTMLBodyElement;     // <body>
  head: HTMLHeadElement;     // <head>
}

// Each HTML element becomes a Node
interface Node {
  // Tree relationships
  parentNode: Node | null;
  childNodes: NodeList;
  // Node properties
  nodeType: number;  // 1=Element, 3=Text, etc.
  nodeName: string;
  nodeValue: string | null;
}

// DOM = HTML as a programmable tree
// - HTML: Static markup
// - DOM: Dynamic object model (specification)
// - Implementation: C++/Rust in browser engines
// - JavaScript: Wrappers via WebIDL bindings
// - Bridge between HTML and JavaScript`,
        output: "DOM: 'I'm a specification, implemented in C++, exposed to JS. 🌳'",
        notes: "Establish the fundamental concept: DOM is a specification (not just JavaScript). It's implemented in native code, exposed via bindings. This sets up the deeper technical content to follow.",
    },
    {
        title: "1. Why the DOM Matters 🧩",
        story: "The DOM isn't just a tree — it's the central bottleneck for every visual change in your web app. Every UI action — layout calculations, paint operations, event propagation — flows through the DOM. Understanding this bottleneck is crucial: a single DOM mutation can trigger style recalculation, layout reflow, and repaint. The DOM is where your JavaScript meets the rendering engine, and every touch has a cost.",
        jsCode: String.raw`// Performance demo: 1000 DOM mutations without batching
// Open DevTools Performance tab before running!

// ❌ BAD: 1000 separate DOM mutations (triggers 1000 layouts!)
function badUpdate() {
  for(let i = 0; i < 1000; i++) {
    document.body.appendChild(document.createElement('div'));
    // Each appendChild triggers:
    // - Style recalculation
    // - Layout reflow
    // - Paint invalidation
  }
}

// ✅ GOOD: Batch mutations (triggers 1 layout)
function goodUpdate() {
  const fragment = document.createDocumentFragment();
  for(let i = 0; i < 1000; i++) {
    fragment.appendChild(document.createElement('div'));
  }
  document.body.appendChild(fragment); // Single DOM touch
}

// Challenging question: Why is changing class on root cheaper?
// Root class change: 1 style recalculation, 1 layout, 1 paint
document.body.className = 'theme-dark';

// vs. Inline style on each item: 1000 style recalculations, 1000 layouts, 1000 paints
for(let i = 0; i < 1000; i++) {
  items[i].style.color = 'red'; // Each triggers full pipeline!
}`,
        structure: String.raw`// DOM as the central bottleneck
interface DOMBottleneck {
  // Every UI action flows through DOM
  uiActions: {
    layout: 'Geometry calculations → DOM reads/writes';
    paint: 'Visual updates → DOM style changes';
    events: 'User interactions → DOM event propagation';
  };
  
  // Cost categorization (always categorize by cost!)
  costCategories: {
    // Style changes (cheapest)
    style: {
      examples: ['classList.add()', 'className =', 'CSS class changes'];
      triggers: 'Style recalculation only';
      cost: 'O(n) where n = affected elements';
    };
    
    // Layout changes (expensive)
    layout: {
      examples: ['width/height changes', 'appendChild()', 'offsetWidth read'];
      triggers: 'Style + Layout reflow';
      cost: 'O(n) where n = dirty subtree';
    };
    
    // Paint changes (moderate)
    paint: {
      examples: ['color changes', 'background changes', 'border changes'];
      triggers: 'Style + Paint invalidation';
      cost: 'O(n) where n = invalidated region';
    };
    
    // Composite changes (cheapest for transforms)
    composite: {
      examples: ['transform', 'opacity', 'will-change'];
      triggers: 'Compositor layer update (off main thread)';
      cost: 'O(1) - GPU accelerated';
    };
  };
}

// Why root class change is cheaper:
interface RootClassChange {
  // Single mutation on root
  mutation: 'document.body.className = "theme"';
  
  // Cascade effect
  cascade: {
    style: '1 style recalculation (root element)';
    layout: '1 layout pass (entire document)';
    paint: '1 paint pass (entire document)';
    total: 'O(1) mutation → O(n) cascade (efficient)';
  };
}

// vs. Inline style on each item:
interface InlineStyleChange {
  // Multiple mutations
  mutations: '1000 × element.style.color = "red"';
  
  // Per-element cost
  perElement: {
    style: '1000 style recalculations';
    layout: '1000 layout passes (if layout-affecting)';
    paint: '1000 paint invalidations';
    total: 'O(1000) mutations → O(1000n) work (inefficient)';
  };
}

// Key insight: DOM is the bottleneck
// - Every visual change = DOM mutation
// - Every DOM mutation has a cost
// - Categorize by cost: style < paint < layout
// - Batch mutations to minimize touches`,
        output: "DOM: 'I'm the bottleneck. Every pixel change flows through me. Know my costs. 💰'",
    },
    {
        title: "1.5. Historical Background — DOM Evolution 📜",
        story: "The DOM didn't spring fully formed. DOM Level 0 (1995-1997) was Netscape's ad-hoc API: document.images, document.forms. DOM Level 1 (1998) standardized the tree model. DOM Level 2 (2000) added events and styles. Today, WHATWG's Living Standard evolves continuously. The DOM is a specification, not an implementation — browsers implement it in C++/Rust, not JavaScript.",
        jsCode: String.raw`// DOM Level 0 (Netscape Navigator, 1995)
document.images[0].src = 'logo.gif';
document.forms[0].elements[0].value = 'text';

// DOM Level 1 (W3C, 1998) - Standardized tree
const node = document.createElement('div');
document.body.appendChild(node);

// DOM Level 2 (W3C, 2000) - Events & Styles
element.addEventListener('click', handler);
element.style.color = 'red';

// Modern (WHATWG Living Standard, ongoing)
element.attachShadow({ mode: 'open' });`,
        structure: String.raw`// Historical timeline
interface DOMHistory {
  // 1995-1997: DOM Level 0 (Netscape + IE)
  level0: {
    vendor: 'Netscape' | 'Microsoft';
    features: ['images', 'forms', 'links'];
    standardization: 'none';
  };
  
  // 1998: DOM Level 1 (W3C Recommendation)
  level1: {
    spec: 'W3C DOM Level 1';
    features: ['Node', 'Element', 'Document'];
    treeModel: true;
  };
  
  // 2000: DOM Level 2 (W3C Recommendation)
  level2: {
    spec: 'W3C DOM Level 2';
    features: ['Events', 'CSS', 'Traversal', 'Range'];
  };
  
  // 2004: DOM Level 3 (W3C Recommendation)
  level3: {
    features: ['XPath', 'Load/Save', 'Validation'];
  };
  
  // 2004-present: WHATWG Living Standard
  livingStandard: {
    spec: 'WHATWG HTML Living Standard';
    model: 'continuous evolution';
    sections: ['§12 DOM', '§13 Events', '§14 Parsing'];
  };
}

// Key insight: DOM is a SPECIFICATION
// - Defined in WebIDL (Web Interface Definition Language)
// - Implemented by browsers in C++/Rust
// - Exposed to JS via bindings (V8 bindings, SpiderMonkey bindings)`,
        output: "History: 'From Netscape's hack to WHATWG's living spec 📖'",
        notes: "Emphasize the transition from W3C snapshots to WHATWG living standard. Explain that DOM Level 0 was never a spec — just what browsers did. DOM Level 1 was the first real specification.",
    },
    {
        title: "1.6. DOM as a Specification, Not Implementation 📋",
        story: "The DOM is defined in WebIDL (Web Interface Definition Language), not JavaScript. Browsers implement it in C++ (Blink, Gecko) or Rust (Servo). JavaScript sees a wrapper generated by bindings. HTML, CSSOM, CSSOM View, and DOM are separate but related specs. Understanding this separation is key to understanding performance.",
        jsCode: String.raw`// What you write (JavaScript)
const div = document.createElement('div');
div.id = 'app';
div.setAttribute('class', 'container');

// What actually happens:
// 1. JS call → V8 bindings layer
// 2. Bindings → C++ DOM implementation (Blink)
// 3. C++ creates native Element object
// 4. C++ returns wrapper reference to JS
// 5. JS wrapper forwards property access to native

// The DOM spec defines the API, not the implementation
// element.id (IDL attribute) vs setAttribute('id') (content attribute)`,
        structure: String.raw`// Specification layers
interface WebStandards {
  // Layer 1: Specifications (WHATWG/W3C)
  specifications: {
    html: 'HTML Living Standard §12 DOM';
    cssom: 'CSSOM Specification';
    cssomView: 'CSSOM View Module';
    webidl: 'WebIDL Specification';
  };
  
  // Layer 2: WebIDL definitions
  webidl: {
    // Example: Element interface definition
    interface: 'interface Element : Node';
    attributes: 'readonly attribute DOMString? id';
    methods: 'void setAttribute(DOMString name, DOMString value)';
  };
  
  // Layer 3: Browser implementation (C++/Rust)
  implementation: {
    language: 'C++' | 'Rust';
    engine: 'Blink' | 'Gecko' | 'WebKit' | 'Servo';
    location: 'renderer process';
  };
  
  // Layer 4: JS bindings (generated from WebIDL)
  bindings: {
    generator: 'WebIDL compiler';
    output: 'V8 bindings' | 'SpiderMonkey bindings';
    purpose: 'JS ↔ Native bridge';
  };
}

// Key distinction:
// - IDL attributes: element.id (direct property)
// - Content attributes: element.getAttribute('id') (HTML attribute)
// - Reflected attributes: element.className ↔ class attribute`,
        output: "Spec: 'I define the contract. Browsers implement it. 🔧'",
        notes: "Clarify that DOM, HTML, CSSOM, and CSSOM View are separate specs. Show how WebIDL generates bindings. Explain IDL vs content attributes with real examples.",
    },
    {
        title: "2. From HTML to Pixels — The Browser Pipeline 🚀",
        story: "When your browser loads a page, it performs a symphony of subsystems: network → tokenizer → parser → DOM → CSSOM → render tree → layout → paint → composite.",
        jsCode: String.raw`// Pseudocode summary:
fetch('index.html') → tokenize() → parse() → buildDOM() → parseCSS() → buildCSSOM() → combine() → layout() → paint()`,
        structure: String.raw`interface BrowserPipeline {
  // Stage 1: Network → Tokens
  tokenize(html: string): Token[];
  // Stage 2: Tokens → DOM Tree
  parse(tokens: Token[]): NodeTree;
  // Stage 3: DOM + CSS → Styled Tree
  style(dom: NodeTree): StyledTree;
  // Stage 4: Styled → Geometry
  layout(tree: StyledTree): GeometryTree;
  // Stage 5: Geometry → Pixels
  paint(geo: GeometryTree): Bitmap;
  // Stage 6: Layers → GPU
  composite(layers: Bitmap[]): Frame;
}`,
        output: "Each stage feeds the next — async and overlapping for speed.",
        notes: "Emphasize the parallelism between HTML parsing and CSS parsing. Rendering engines like Blink optimize these with incremental layout.",
    },
    {
        title: "2.5. Browser Engine Architecture — The Real Structure 🏗️",
        story: "Modern browsers have multiple trees: DOM Tree (structure), Style Tree (computed styles), Layout Tree (geometry), Fragment Tree (line breaks), Paint Artifacts (draw commands), and Compositor Tree (layers). The Render Tree is an abstraction — in reality, these are separate data structures that reference each other. LayoutNG (Chrome) and modern pipelines optimize this further.",
        jsCode: String.raw`// What you think happens:
// DOM Tree → Render Tree → Layout → Paint

// What actually happens (Blink/Chrome):
const domTree = parseHTML(html);           // DOM Tree
const styleTree = computeStyles(domTree);  // Style Tree (CSSOM-derived)
const layoutTree = layout(styleTree);      // Layout Tree (LayoutNG)
const fragmentTree = fragmentize(layoutTree); // Fragment Tree (text breaks)
const paintArtifacts = paint(fragmentTree);   // Paint Artifacts
const compositorTree = layerize(paintArtifacts); // Compositor Tree

// Each tree references the previous:
// LayoutObject → Element (DOM)
// PaintArtifact → LayoutObject
// CompositorLayer → PaintArtifact`,
        structure: String.raw`// Modern browser engine architecture (Blink/Chrome)
interface BrowserEngine {
  // Tree 1: DOM Tree (from HTML parsing)
  domTree: {
    type: 'Document';
    nodes: Node[];
    purpose: 'Structure, events, JS access';
  };
  
  // Tree 2: Style Tree (from CSSOM + DOM)
  styleTree: {
    type: 'ComputedStyle';
    nodes: ComputedStyle[];
    purpose: 'Resolved CSS values';
    references: 'DOM nodes';
  };
  
  // Tree 3: Layout Tree (LayoutNG in Chrome)
  layoutTree: {
    type: 'LayoutObject';
    nodes: LayoutObject[];
    purpose: 'Geometry (x, y, width, height)';
    references: 'Style nodes, DOM nodes';
  };
  
  // Tree 4: Fragment Tree (text layout)
  fragmentTree: {
    type: 'Fragment';
    nodes: Fragment[];
    purpose: 'Line breaks, text runs';
    references: 'LayoutObjects';
  };
  
  // Tree 5: Paint Artifacts
  paintArtifacts: {
    type: 'PaintArtifact';
    nodes: PaintCommand[];
    purpose: 'Draw commands (fill, stroke, text)';
    references: 'Fragments';
  };
  
  // Tree 6: Compositor Tree
  compositorTree: {
    type: 'CompositorLayer';
    nodes: CompositorLayer[];
    purpose: 'GPU layers, transforms';
    references: 'Paint artifacts';
  };
}

// Key insight: Render Tree is an abstraction
// - Not a single tree in modern engines
// - Multiple trees with cross-references
// - Each tree optimized for its purpose
// - LayoutNG, PaintNG are modern optimizations`,
        output: "Engine: 'I'm not one tree. I'm a forest of specialized trees. 🌲🌲🌲'",
        notes: "Clarify that 'Render Tree' is a teaching abstraction. Real engines have separate trees. Mention LayoutNG (Chrome's new layout engine) and PaintNG. Show how trees reference each other via pointers.",
    },
    {
        title: "3. HTML Tokenization & Parsing ⚙️",
        story: "HTML is parsed by a finite-state machine. Each tag opens or closes stack frames. When the parser finds <div>, it pushes; when </div>, it pops. Self-closing tags shortcut this.",
        jsCode: String.raw`const stack = [];
for (const token of tokens) {
  if (token.type === 'startTag') stack.push(token);
  else if (token.type === 'endTag') stack.pop();
}`,
        structure: String.raw`type Token = {
  type: 'startTag' | 'endTag' | 'text' | 'comment' | 'doctype';
  name?: string;      // Tag name: 'div', 'p', etc.
  content?: string;  // Text content
  attributes?: Map<string, string>;
  selfClosing?: boolean;
};

// Parser state stack
type ParseStack = Array<{
  tag: string;
  node: Node;
  attributes: Map<string, string>;
}>;`,
        output: "Parser: 'I build a forgiving tree — I'll fix your broken HTML for you 😏'",
        notes: "HTML parsers are forgiving — that's why <p><div></p></div> doesn't crash your browser. The tree construction algorithm heals invalid structures automatically.",
    },
    {
        title: "4. The DOM Data Structure 🧱",
        story: "Each Node in the DOM is part of a doubly linked tree. Every node knows its parent, siblings, and children. That's why DOM operations can be O(1) — the pointers already exist.",
        jsCode: String.raw`const node = {
  parent: null,
  firstChild: null,
  nextSibling: null,
  previousSibling: null,
  nodeType: 1,
  tagName: 'DIV',
  attributes: new Map()
};`,
        structure: String.raw`interface Node {
  // Tree pointers (O(1) navigation)
  parentNode: Node | null;
  firstChild: Node | null;
  lastChild: Node | null;
  nextSibling: Node | null;
  previousSibling: Node | null;
  // Node metadata
  nodeType: number;  // 1=Element, 3=Text, 8=Comment, etc.
  nodeName: string;
  // Element-specific
  tagName?: string;
  attributes?: NamedNodeMap;
  // Collection access
  childNodes: NodeList;
  children: HTMLCollection;
}`,
        output: "DOM: 'I'm a linked data structure, not an array.'",
        notes: "Use this slide to visualize the internal tree pointers — parentNode, firstChild, lastChild, nextSibling, previousSibling.",
    },
    {
        title: "5. Inside the Browser — Internal Slots & Wrappers 🔍",
        story: "Each DOM node is actually two layers: a JS wrapper and a native (C++/Rust) object. The JS layer is what you see, but the native layer holds the real data.",
        jsCode: String.raw`// JS wrapper
element.tagName; // JS access → forwarded to native slot
// Internal (C++) object: stores geometry, attributes, event listeners.`,
        structure: String.raw`// JS Wrapper (V8/SpiderMonkey)
class Element {
  // Hidden internal slot (not accessible in JS)
  [[InternalSlot]]: NativeElementReference;
  
  // Public JS API forwards to native
  tagName: string;  // → native.getTagName()
  attributes: NamedNodeMap;  // → native.getAttributes()
}

// Native Layer (C++/Rust in browser engine)
interface NativeElementReference {
  geometry: Geometry;
  style: ComputedStyle;
  eventListeners: EventListener[];
  layoutState: LayoutState;
}`,
        output: "JS: 'I'm the façade.' | Engine: 'I'm the muscle 💪'",
        notes: "Explain how V8 or SpiderMonkey stores JS wrappers separately and keeps a pointer to the native DOM node. Internal slots are invisible to JS but specified in the HTML Standard.",
    },
    {
        title: "5.5. WebIDL + Bindings — The JS-to-Native Bridge 🌉",
        story: "WebIDL (Web Interface Definition Language) defines DOM interfaces. Browsers compile WebIDL into bindings that connect JavaScript to native C++/Rust code. IDL attributes (like element.id) are direct properties; content attributes (like setAttribute('id')) are HTML attributes. Some IDL attributes reflect content attributes, but not all.",
        jsCode: String.raw`// WebIDL definition (from HTML spec):
// interface Element : Node {
//   attribute DOMString? id;
//   void setAttribute(DOMString qualifiedName, DOMString value);
// }

// In JavaScript:
const el = document.createElement('div');

// IDL attribute (direct property access)
el.id = 'myId';              // → native.setId('myId')
console.log(el.id);          // → native.getId()

// Content attribute (HTML attribute)
el.setAttribute('id', 'myId'); // → native.setAttribute('id', 'myId')
el.getAttribute('id');         // → native.getAttribute('id')

// Reflected attribute (IDL reflects content)
el.className = 'box';         // Also sets 'class' attribute
el.setAttribute('class', 'box'); // Also sets className property

// Non-reflected IDL attribute
el.offsetWidth;               // Computed, not from attribute
// No corresponding HTML attribute exists`,
        structure: String.raw`// WebIDL interface definition
interface Element : Node {
  // IDL attribute (direct property)
  attribute DOMString? id;
  
  // Method
  void setAttribute(DOMString qualifiedName, DOMString value);
  DOMString? getAttribute(DOMString qualifiedName);
  
  // Read-only computed property
  readonly attribute unsigned long offsetWidth;
}

// Generated bindings (pseudocode)
class ElementBinding {
  // IDL attribute accessor
  get id() {
    return this.nativeElement.getId();
  }
  set id(value) {
    this.nativeElement.setId(value);
    // If reflected, also update content attribute
    if (this.reflectsContentAttribute('id')) {
      this.nativeElement.setAttribute('id', value);
    }
  }
  
  // Method binding
  setAttribute(name, value) {
    this.nativeElement.setAttribute(name, value);
  }
  
  // Read-only property
  get offsetWidth() {
    // Forces layout calculation
    return this.nativeElement.getLayoutBox().width;
  }
}

// Attribute reflection rules:
// - Some IDL attributes reflect content attributes (id, className)
// - Some are one-way (value reflects defaultValue, not vice versa)
// - Some are computed (offsetWidth, scrollTop)
// - Some have no HTML equivalent (innerHTML, textContent)`,
        output: "WebIDL: 'I define the contract. Bindings enforce it. ⚖️'",
        notes: "Show real WebIDL from HTML spec. Explain reflection rules with examples. Demonstrate that reading offsetWidth forces layout (show in DevTools).",
    },
    {
        title: "6. CSSOM & Render Tree 🌈",
        story: "DOM gives structure. CSSOM gives style. The render tree merges them — but only includes visible nodes (no <head>, no display:none).",
        jsCode: String.raw`const renderTree = merge(domTree, cssom);
renderTree = filterVisible(renderTree);`,
        structure: String.raw`interface RenderNode {
  // From DOM
  domNode: Node;
  // From CSSOM
  computedStyle: ComputedStyle;
  // Computed layout
  boxModel: BoxModel;
  // Render tree structure
  children: RenderNode[];
  // Visibility flag
  isVisible: boolean;  // display:none → false
}

interface BoxModel {
  contentBox: Box;
  paddingBox: Box;
  borderBox: Box;
  marginBox: Box;
}`,
        output: "Render Tree: 'I'm the DOM's fashionable cousin 👗'",
        notes: "Explain why 'display:none' removes elements from render tree but 'visibility:hidden' doesn't. Show that computed styles live in CSSOM, not the DOM itself.",
    },
    {
        title: "7. Layout (Reflow) & Paint 🎨",
        story: "Once the render tree is built, layout computes geometry (x, y, width, height). Paint then converts boxes into draw commands. Finally, compositing sends layers to the GPU.",
        jsCode: String.raw`function layout(node) {
  node.box.width = computeWidth(node);
  node.children.forEach(layout);
}
function paint(node) { drawBox(node.box); }`,
        structure: String.raw`interface Box {
  // Position
  x: number;
  y: number;
  // Dimensions
  width: number;
  height: number;
  // Layout metadata
  zIndex: number;
  layer: Layer;
}

interface LayoutResult {
  boxes: Box[];
  dirty: boolean;  // needs reflow
  cached: boolean; // can use cached layout
}

interface PaintCommand {
  box: Box;
  style: PaintStyle;
  type: 'fill' | 'stroke' | 'text';
}`,
        output: "Layout: O(n), Paint: O(n). Changes here are expensive 💸",
        notes: "Changing layout-triggering properties (width, font-size) forces reflow; paint-only ones (color, background) are cheaper.",
    },
    {
        title: "7.5. Rendering Pipeline Deep Dive — Invalidation & Dirty Bits 🔄",
        story: "The rendering pipeline uses invalidation to avoid unnecessary work. Style invalidation marks elements needing style recalculation. Layout invalidation (dirty bits) marks subtrees needing layout. Paint invalidation marks regions needing repaint. The browser batches these and processes them between tasks. requestAnimationFrame aligns your updates with the pipeline.",
        jsCode: String.raw`// Style invalidation
element.style.color = 'red';        // Marks element + descendants as style-dirty
element.classList.add('active');    // Triggers style recalculation

// Layout invalidation (dirty bit propagation)
element.style.width = '200px';      // Marks element + ancestors as layout-dirty
element.style.height = '100px';     // LayoutNG will recalculate subtree

// Paint invalidation
element.style.backgroundColor = 'blue'; // Marks paint region as dirty
// PaintNG will repaint affected area

// Forced layout (synchronous, expensive!)
const width = element.offsetWidth;  // Forces layout NOW
element.style.width = width + 10 + 'px'; // Another layout

// Batched updates (better!)
requestAnimationFrame(() => {
  // All reads grouped
  const widths = elements.map(el => el.offsetWidth);
  // All writes grouped
  elements.forEach((el, i) => el.style.width = widths[i] + 10 + 'px');
});`,
        structure: String.raw`// Invalidation system
interface InvalidationSystem {
  // Style invalidation
  styleInvalidation: {
    trigger: 'CSS change, class change, attribute change';
    scope: 'Element + descendants';
    process: 'Selector matching → Style resolution';
    cost: 'O(n) where n = affected elements';
  };
  
  // Layout invalidation (dirty bit propagation)
  layoutInvalidation: {
    trigger: 'Width/height change, font change, content change';
    scope: 'Element + ancestors (for containing block) + descendants';
    dirtyBits: {
      needsLayout: boolean;
      needsPositionedMovementLayout: boolean;
      needsSimplifiedLayout: boolean;
    };
    process: 'LayoutNG recalculates geometry';
    cost: 'O(n) where n = dirty subtree';
  };
  
  // Paint invalidation
  paintInvalidation: {
    trigger: 'Color, background, border change';
    scope: 'Paint region (rectangle)';
    process: 'PaintNG generates draw commands';
    cost: 'O(n) where n = invalidated area';
  };
}

// Pipeline scheduling
interface PipelineScheduler {
  // Main thread tasks
  mainThread: {
    style: 'Between tasks, before layout';
    layout: 'Between tasks, after style';
    paint: 'Between tasks, after layout';
  };
  
  // Compositor thread (off main thread)
  compositorThread: {
    compositing: 'Parallel to main thread';
    rasterization: 'GPU-accelerated';
  };
  
  // requestAnimationFrame alignment
  rafAlignment: {
    callback: 'Called before next paint';
    batching: 'Groups DOM reads/writes';
    timing: '~16.67ms intervals (60fps)';
  };
}

// Dirty bit propagation example
interface LayoutDirtyBit {
  // When element.width changes:
  propagation: {
    self: 'needsLayout = true';
    ancestors: 'Check containing block chain';
    descendants: 'All children need layout';
  };
  
  // LayoutNG optimization
  optimization: {
    cachedLayout: 'Reuse if nothing changed';
    incrementalLayout: 'Only recalc dirty subtrees';
    parallelLayout: 'Independent subtrees in parallel';
  };
}`,
        output: "Pipeline: 'I invalidate smartly. You batch wisely. 🤝'",
        notes: "Show dirty bit propagation with a visual tree. Demonstrate forced layout in DevTools. Explain how rAF batches align with the pipeline. Mention LayoutNG and PaintNG optimizations.",
    },
    {
        title: "8. Event Model — Capture to Bubble 🪄",
        story: "Every event travels three phases: capture → target → bubble. Shadow DOM modifies this path via composedPath(). Event delegation uses this efficiently to listen once for many targets.",
        jsCode: String.raw`document.body.addEventListener('click', e => {
  if (e.target.matches('.btn')) console.log('Delegated click!');
}, true);`,
        structure: String.raw`interface Event {
  type: string;           // 'click', 'keydown', etc.
  target: Node;            // Original target
  currentTarget: Node;     // Current handler node
  path: EventPath;        // Full propagation path
  phase: 'capture' | 'target' | 'bubble';
  bubbles: boolean;
  cancelable: boolean;
}

interface EventPath {
  capture: Node[];  // Root → target (capture phase)
  target: Node;     // Actual target element
  bubble: Node[];   // Target → root (bubble phase)
}`,
        output: "Event: 'I travel the DOM like a ghost 👻'",
        notes: "Show visual of capture vs bubble. Mention passive:true, once:true, and composed:true options.",
    },
    {
        title: "9. Shadow DOM & Slots 🕶️",
        story: "Shadow DOM creates isolated subtrees. Slots allow external (light DOM) content to be projected inside. Each has its own style scope.",
        jsCode: String.raw`const host = document.createElement('div');
const shadow = host.attachShadow({ mode: 'open' });
shadow.innerHTML = \`<slot></slot><style>:host{border:1px solid}</style>\`;`,
        structure: String.raw`interface ShadowRoot extends DocumentFragment {
  mode: 'open' | 'closed';
  host: Element;  // Host element
  // Separate tree with own scope
  children: Node[];
  // Style isolation
  adoptedStyleSheets: CSSStyleSheet[];
}

interface ShadowHost {
  shadowRoot: ShadowRoot | null;
  // Light DOM children (projected via slots)
  children: HTMLCollection;
}

// Slot projection
interface SlotAssignment {
  slot: HTMLSlotElement;
  assignedNodes: Node[];  // From light DOM
}`,
        output: "Shadow DOM: 'I live in my own world 🪐'",
        notes: "Mention event retargeting — events from shadowed elements appear to come from the host. Show composedPath() difference.",
    },
    {
        title: "9.5. Shadow DOM Internals — Retargeting & Flattened Tree 🔬",
        story: "Shadow DOM's magic lies in event retargeting and the flattened tree. When an event fires inside shadow DOM, it's retargeted to appear from the host. composedPath() reveals the true path through shadow boundaries. The slotting algorithm creates a 'flattened tree' that merges light and shadow DOM for rendering, while keeping them separate in the DOM tree.",
        jsCode: String.raw`// Shadow DOM structure
const host = document.createElement('my-component');
const shadow = host.attachShadow({ mode: 'open' });
shadow.innerHTML = '<button id="shadow-btn">Click</button>';
host.appendChild(document.createTextNode('Light DOM'));

// Event retargeting
shadow.getElementById('shadow-btn').addEventListener('click', (e) => {
  console.log(e.target);           // <my-component> (retargeted!)
  console.log(e.composedPath());   // [button, shadow-root, my-component, body, ...]
  console.log(e.composedPath()[0]); // <button> (actual target)
});

// Slotting algorithm
shadow.innerHTML = '<slot name="content"></slot>';
host.innerHTML = '<span slot="content">Slotted!</span>';

// Flattened tree (for rendering)
// Light DOM: <my-component><span slot="content">Slotted!</span></my-component>
// Shadow DOM: <shadow-root><slot name="content"></slot></shadow-root>
// Flattened: <my-component>
//              <shadow-root>
//                <slot name="content">
//                  → <span>Slotted!</span> (assigned node)
//                </slot>
//              </shadow-root>
//            </my-component>`,
        structure: String.raw`// Event retargeting algorithm
interface EventRetargeting {
  // When event fires in shadow DOM
  originalTarget: Node;        // Actual element (e.g., <button>)
  retargetedTarget: Node;      // Host element (e.g., <my-component>)
  
  // composedPath() reveals true path
  composedPath: Node[];        // [button, shadow-root, host, body, ...]
  
  // Retargeting rules
  rules: {
    capturePhase: 'Target = host (retargeted)';
    bubblePhase: 'Target = host (retargeted)';
    composed: 'Event crosses shadow boundary';
    nonComposed: 'Event stays within shadow boundary';
  };
}

// Slotting algorithm
interface SlottingAlgorithm {
  // Step 1: Find slots in shadow DOM
  slots: HTMLSlotElement[];
  
  // Step 2: Find slottable nodes in light DOM
  slottables: Node[];  // Nodes with slot attribute
  
  // Step 3: Assign nodes to slots
  assignment: {
    slot: HTMLSlotElement;
    assignedNodes: Node[];  // From light DOM
    fallbackContent: Node[]; // If no assigned nodes
  };
  
  // Step 4: Create flattened tree
  flattenedTree: {
    structure: 'Light + Shadow merged for rendering';
    purpose: 'Layout, paint, event handling';
    separation: 'DOM trees remain separate';
  };
}

// CSS scoping
interface ShadowCSSScoping {
  // Style isolation
  scopedStyles: {
    shadowRoot: 'Styles don\'t leak out';
    lightDOM: 'Styles don\'t leak in (except ::part)';
  };
  
  // Special selectors
  selectors: {
    ':host': 'Selects shadow host';
    ':host(selector)': 'Selects host if matches';
    '::slotted(selector)': 'Selects slotted content';
    '::part(name)': 'Exposes styling API';
  };
  
  // Adopted stylesheets
  adoptedStyleSheets: CSSStyleSheet[];  // Shared stylesheets
}`,
        output: "Shadow DOM: 'I retarget events, flatten trees, and scope styles. 🎭'",
        notes: "Show event retargeting with live example. Demonstrate composedPath() in DevTools. Explain flattened tree vs DOM tree. Show slotting with named slots. Mention ::part() for styling API.",
    },
    {
        title: "10. MutationObserver & Live Collections 👀",
        story: "DOM used to have mutation events — synchronous and slow. MutationObserver replaced them: async, batched, efficient.",
        jsCode: String.raw`const obs = new MutationObserver(records => console.log(records));
obs.observe(document.body, { childList: true, subtree: true });`,
        structure: String.raw`interface MutationRecord {
  type: 'childList' | 'attributes' | 'characterData';
  target: Node;
  // For childList mutations
  addedNodes: NodeList;
  removedNodes: NodeList;
  previousSibling: Node | null;
  nextSibling: Node | null;
  // For attribute mutations
  attributeName: string | null;
  oldValue: string | null;
}

interface MutationObserver {
  observe(target: Node, options: MutationObserverInit): void;
  disconnect(): void;
  takeRecords(): MutationRecord[];
}

interface MutationObserverInit {
  childList: boolean;
  subtree: boolean;
  attributes: boolean;
  attributeOldValue: boolean;
}`,
        output: "Observer: 'I see everything — eventually ⏳'",
        notes: "Contrast with live HTMLCollections — these auto-update immediately and are costly to maintain.",
    },
    {
        title: "11. Real DOM vs Virtual DOM 🧠",
        story: "React's Virtual DOM is a lightweight JS representation of the real DOM. It computes diffs and applies minimal updates. It's not faster than the real DOM — it's *smarter* about when to touch it. React Fiber is a scheduler, not a faster DOM. The cost model differs: DOM mutations are expensive, but scheduling and diffing are cheap in JS.",
        jsCode: String.raw`// Virtual DOM (React)
const vdom = { 
  type: 'div', 
  props: { className: 'box', children: 'Hi' },
  key: null
};

// Diffing algorithm
const diff = (oldV, newV) => {
  if (oldV.type !== newV.type) return { type: 'replace' };
  if (oldV.key !== newV.key) return { type: 'replace' };
  return { type: 'update', props: diffProps(oldV.props, newV.props) };
};

// React Fiber scheduler
// Fiber doesn't make DOM faster — it schedules when to touch it
function scheduleUpdate(fiber) {
  // Priority-based scheduling
  if (isHighPriority(fiber)) {
    scheduleSyncWork(fiber);  // Immediate
  } else {
    scheduleConcurrentWork(fiber);  // Deferred
  }
}

// Cost comparison
// DOM mutation: ~0.1-1ms per element (native, optimized)
// VDOM diff: ~0.01ms per element (JS, fast)
// VDOM reconciliation: Batches DOM mutations
// Result: Fewer, batched DOM touches`,
        structure: String.raw`// Virtual DOM architecture
interface VirtualDOM {
  // VNode representation
  vnode: {
    type: string | Function;
    props: Record<string, any>;
    children: VNode[] | string;
    key?: string | number;
  };
  
  // Diffing phase
  diffing: {
    algorithm: 'Tree diff with keys';
    optimization: 'Skip subtrees with same key';
    output: 'Update instructions';
  };
  
  // Reconciliation phase
  reconciliation: {
    batching: 'Group DOM mutations';
    scheduling: 'React Fiber scheduler';
    commit: 'Apply to real DOM';
  };
}

// React Fiber (scheduler, not DOM optimization)
interface FiberScheduler {
  // Fiber node structure
  fiberNode: {
    type: string | Function;
    return: FiberNode | null;  // parent
    child: FiberNode | null;   // first child
    sibling: FiberNode | null; // next sibling
    alternate: FiberNode | null; // previous version
    effectTag: number;         // What to do (update, delete, etc.)
    stateNode: Node | null;    // Real DOM node
    expirationTime: number;    // Priority
  };
  
  // Scheduling
  scheduling: {
    sync: 'High priority (user input)';
    concurrent: 'Low priority (background)';
    deferred: 'Lowest priority';
    interruption: 'Can pause and resume';
  };
  
  // Cost model
  costModel: {
    vdomDiff: 'O(n) in JS (fast)';
    domMutation: 'O(1) per element (native, but expensive)';
    batching: 'Reduces DOM touches';
    scheduling: 'Avoids blocking main thread';
  };
}

// Key insight: VDOM is about scheduling, not speed
// - DOM mutations are always expensive
// - VDOM batches and schedules them intelligently
// - Fiber allows interruption and prioritization
// - Not faster DOM, but smarter DOM access`,
        output: "React: 'I'm a scheduler, not a speed demon. I orchestrate DOM touches. 🎼'",
        notes: "Clarify that React Fiber is a scheduler. VDOM doesn't make DOM faster — it makes DOM access smarter. Show cost model: diffing is cheap JS, DOM mutations are expensive native. Demonstrate batching with React DevTools Profiler.",
    },
    {
        title: "12. DOM Performance Engineering ⚡",
        story: "DOM ops are expensive — but predictable if you know the model. Read-write cycles cause layout thrashing. Batch updates. Minimize reflows. Use DocumentFragment, requestAnimationFrame, and compositing wisely.",
        jsCode: String.raw`const frag = document.createDocumentFragment(); 
for(let i=0; i<1000; i++) frag.appendChild(document.createElement('div'));
document.body.appendChild(frag);`,
        structure: String.raw`// Batch structure for DOM updates
interface BatchUpdate {
  reads: ReadOperation[];
  writes: WriteOperation[];
  frame: number;
}

interface ReadOperation {
  type: 'layout' | 'style' | 'scroll';
  node: Node;
  property: string;
}

interface WriteOperation {
  type: 'style' | 'attribute' | 'structure';
  node: Node;
  changes: Record<string, any>;
}

// Frame-based batching
function batchUpdates(updates: BatchUpdate) {
  requestAnimationFrame(() => {
    // Group reads first
    executeReads(updates.reads);
    // Then writes
    executeWrites(updates.writes);
  });
}`,
        output: "Browser: 'Feed me updates in chunks, not crumbs 🍞'",
        notes: "Explain forced reflow (reading offsetWidth after writing style). Teach batching: group DOM writes separately from reads.",
    },
    {
        title: "12.5. Modern Performance Techniques — Containment & Visibility 🚀",
        story: "CSS Containment (contain: layout, paint, style) tells the browser that a subtree is isolated, allowing optimizations. content-visibility: auto skips rendering off-screen content. display: contents removes the box. These modern APIs reduce recalculation cost in large DOMs.",
        jsCode: String.raw`// CSS Containment
.container {
  contain: layout paint style;
  /* Browser knows: layout/paint/style don't escape this element */
  /* Can optimize: skip layout of descendants if container unchanged */
}

// content-visibility (skips rendering off-screen)
.long-list {
  content-visibility: auto;
  /* Off-screen items: no layout, no paint */
  /* On-screen items: rendered normally */
}

// display: contents (removes box)
.wrapper {
  display: contents;
  /* Element's box removed, children render as if wrapper doesn't exist */
}

// JavaScript API
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.contentVisibility = 'visible';
    } else {
      entry.target.style.contentVisibility = 'auto';
    }
  });
});

// Display locking (experimental)
element.style.display = 'lock';
// Browser locks layout until you unlock
element.style.display = 'unlock';`,
        structure: String.raw`// CSS Containment
interface Containment {
  // Containment types
  types: {
    layout: 'Layout changes don't affect outside';
    paint: 'Paint doesn't escape bounds';
    style: 'Style recalculation isolated';
    size: 'Size changes don't affect outside';
    strict: 'All of the above';
  };
  
  // Optimization benefits
  benefits: {
    layout: 'Skip layout of contained subtree';
    paint: 'Skip paint of contained subtree';
    style: 'Skip style recalculation of contained subtree';
    compositing: 'Promote to own layer';
  };
  
  // Use cases
  useCases: {
    widgets: 'Isolated components';
    lists: 'Long scrollable lists';
    modals: 'Isolated overlays';
  };
}

// content-visibility
interface ContentVisibility {
  // Values
  values: {
    visible: 'Normal rendering';
    auto: 'Skip off-screen, render on-screen';
    hidden: 'Skip rendering (like display: none)';
  };
  
  // Mechanism
  mechanism: {
    offScreen: 'No layout, no paint';
    onScreen: 'Normal rendering';
    transition: 'Automatic when scrolling';
  };
  
  // Benefits
  benefits: {
    initialLoad: 'Faster first paint';
    scrolling: 'Smooth scrolling in long lists';
    memory: 'Reduced memory for off-screen content';
  };
}

// Display locking (experimental)
interface DisplayLocking {
  // Lock mechanism
  lock: {
    purpose: 'Prevent layout until ready';
    useCase: 'Prevent layout shift during async content load';
    api: 'element.style.display = "lock"';
  };
  
  // Unlock
  unlock: {
    trigger: 'element.style.display = "unlock"';
    result: 'Layout happens atomically';
  };
}`,
        output: "Modern APIs: 'I contain, I skip, I lock. Performance wins. 🎯'",
        notes: "Show containment in DevTools (highlight contained subtrees). Demonstrate content-visibility with a long list. Show layout shift reduction. Mention browser support and fallbacks.",
    },
    {
        title: "13. Task Queue + Rendering — Microtasks, Macrotasks & Pipeline 🎪",
        story: "JavaScript runs in a task queue. Microtasks (Promises, queueMicrotask) run after each macrotask. Macrotasks (setTimeout, events) run one per turn. The browser schedules style/layout/paint between tasks. Understanding this helps you time DOM updates correctly.",
        jsCode: String.raw`// Task execution order
console.log('1. Sync');

setTimeout(() => console.log('4. Macrotask (setTimeout)'), 0);

Promise.resolve().then(() => console.log('3. Microtask (Promise)'));

queueMicrotask(() => console.log('3. Microtask (queueMicrotask)'));

console.log('2. Sync');

// Output: 1, 2, 3, 3, 4

// DOM mutations and rendering
element.style.width = '200px';  // Write (queued)
console.log(element.offsetWidth); // Read (forces layout NOW)

// Better: batch reads and writes
requestAnimationFrame(() => {
  // All reads
  const widths = elements.map(el => el.offsetWidth);
  // All writes
  elements.forEach((el, i) => el.style.width = widths[i] + 10 + 'px');
  // Browser will batch style/layout/paint between this and next task
});

// Microtask timing
button.addEventListener('click', () => {
  element.style.display = 'none';
  Promise.resolve().then(() => {
    // Microtask runs BEFORE next paint
    // DOM already updated, but not painted yet
    console.log(element.offsetWidth); // 0 (hidden)
  });
});`,
        structure: String.raw`// Task queue architecture
interface TaskQueue {
  // Macrotasks (one per event loop turn)
  macrotasks: {
    sources: ['setTimeout', 'setInterval', 'I/O', 'UI events', 'postMessage'];
    execution: 'One macrotask per turn';
    timing: 'After current call stack empties';
  };
  
  // Microtasks (all run after each macrotask)
  microtasks: {
    sources: ['Promise.then', 'queueMicrotask', 'MutationObserver'];
    execution: 'All microtasks run before next macrotask';
    timing: 'After macrotask, before rendering';
  };
  
  // Rendering pipeline
  rendering: {
    timing: 'Between macrotasks';
    steps: ['Style calculation', 'Layout', 'Paint', 'Composite'];
    alignment: 'requestAnimationFrame called before paint';
  };
}

// Event loop phases
interface EventLoop {
  phases: {
    // Phase 1: Execute macrotask
    macrotask: 'Run one macrotask';
    
    // Phase 2: Execute all microtasks
    microtasks: 'Run all queued microtasks';
    
    // Phase 3: Rendering (if needed)
    rendering: {
      condition: 'If time to render (60fps = ~16.67ms)';
      steps: [
        'Run requestAnimationFrame callbacks',
        'Style calculation',
        'Layout',
        'Paint',
        'Composite'
      ];
    };
    
    // Phase 4: Next macrotask
    next: 'Repeat from Phase 1';
  };
}

// DOM mutation timing
interface DOMMutationTiming {
  // Synchronous mutations
  sync: {
    behavior: 'Applied immediately';
    layout: 'Forced if property read';
    paint: 'Queued for next paint';
  };
  
  // Batched mutations
  batched: {
    mechanism: 'requestAnimationFrame';
    benefit: 'Groups reads and writes';
    timing: 'Before next paint';
  };
  
  // Microtask mutations
  microtask: {
    timing: 'After current task, before paint';
    useCase: 'DOM updates in Promise callbacks';
    caution: 'Can cause layout thrashing if mixed with reads';
  };
}

// Best practices
interface BestPractices {
  reads: 'Group all reads together';
  writes: 'Group all writes together';
  order: 'Reads → Writes (avoid forced layout)';
  batching: 'Use requestAnimationFrame for visual updates';
  microtasks: 'Use for non-visual DOM updates';
}`,
        output: "Event Loop: 'I orchestrate tasks, microtasks, and rendering. 🎭'",
        notes: "Show task queue visualization. Demonstrate microtask vs macrotask timing. Show how rAF aligns with rendering. Use Performance API to measure task timing. Show forced layout in task queue context.",
    },
    {
        title: "14. Benchmarking & Profiling 🔬",
        story: "Measure reflow cost, MutationObserver latency, and event delegation. Use Performance API, Chrome DevTools (Timeline, Paint flashing, Layout Shift metrics).",
        jsCode: String.raw`performance.mark('start'); 
heavyDOMUpdate(); 
performance.mark('end'); 
performance.measure('update', 'start', 'end');`,
        structure: String.raw`interface PerformanceMeasure {
  name: string;
  entryType: 'measure' | 'mark' | 'navigation';
  startTime: number;
  duration: number;
  detail?: any;
}

interface PerformanceTiming {
  // Navigation timing
  navigationStart: number;
  domContentLoaded: number;
  loadComplete: number;
  // DOM timing
  domInteractive: number;
  domComplete: number;
}

interface LayoutShift {
  value: number;
  sources: LayoutShiftSource[];
  hadRecentInput: boolean;
}

// Profiling structure
interface ProfileData {
  measures: PerformanceMeasure[];
  timing: PerformanceTiming;
  layoutShifts: LayoutShift[];
}`,
        output: "Performance: 'Measure before you optimize ⚖️'",
        notes: "Encourage live demo — show forced reflow in DevTools with console.time and paint flashing.",
    },
    {
        title: "15. Final Thoughts & Reading List 📚",
        story: "The DOM isn't just HTML. It's a specification defined in WebIDL, implemented in C++/Rust by browser engines, exposed to JavaScript via bindings. It's a dynamic object model backed by linked lists, event graphs, multiple rendering trees (DOM, Style, Layout, Fragment, Paint, Compositor), invalidation systems, and task queues. Master it, and you master the browser.",
        jsCode: String.raw`// Complete pipeline summary
// HTML → Tokens → DOM Tree (specification)
// CSS → CSSOM → Style Tree
// DOM + CSSOM → Layout Tree (LayoutNG) → Fragment Tree
// → Paint Artifacts (PaintNG) → Compositor Tree → GPU

// Key concepts:
// - DOM is a specification (WHATWG), not an implementation
// - WebIDL defines interfaces, bindings expose to JS
// - Multiple trees, not just "Render Tree"
// - Invalidation (style, layout, paint) drives updates
// - Task queue orchestrates JS, microtasks, rendering
// - Modern APIs: containment, content-visibility, display locking`,
        structure: String.raw`// Complete DOM architecture overview
interface DOMArchitecture {
  // Layer 0: Specification
  specification: {
    html: 'WHATWG HTML Living Standard §12 DOM';
    cssom: 'CSSOM Specification (W3C)';
    cssomView: 'CSSOM View Module (W3C)';
    webidl: 'WebIDL Specification (W3C)';
  };
  
  // Layer 1: Parsing
  parsing: {
    htmlParser: HTMLParser;
    cssParser: CSSParser;
    tokenization: 'Finite-state machine';
  };
  
  // Layer 2: Trees (multiple, not just one!)
  trees: {
    dom: 'Document (structure, events, JS access)';
    style: 'ComputedStyle (resolved CSS)';
    layout: 'LayoutObject (geometry, LayoutNG)';
    fragment: 'Fragment (text layout, line breaks)';
    paint: 'PaintArtifact (draw commands, PaintNG)';
    compositor: 'CompositorLayer (GPU layers)';
  };
  
  // Layer 3: Invalidation & Updates
  invalidation: {
    style: 'Selector matching, style recalculation';
    layout: 'Dirty bit propagation, LayoutNG';
    paint: 'Paint invalidation, PaintNG';
    scheduling: 'Between tasks, rAF alignment';
  };
  
  // Layer 4: Interaction
  interaction: {
    eventSystem: 'Capture, target, bubble, retargeting';
    mutationObserver: 'Async change notifications';
    taskQueue: 'Macrotasks, microtasks, rendering';
  };
  
  // Layer 5: Modern Optimizations
  optimizations: {
    containment: 'CSS containment (layout, paint, style)';
    contentVisibility: 'Skip off-screen rendering';
    displayLocking: 'Atomic layout updates';
  };
}

// Key structures:
// - Document: root of DOM tree
// - Node: base unit with parent/child pointers
// - Element: node with tag, attributes, style
// - ComputedStyle: resolved CSS values
// - LayoutObject: geometric layout (LayoutNG)
// - Fragment: text layout result
// - PaintArtifact: draw commands (PaintNG)
// - CompositorLayer: GPU-accelerated layer
// - Event: propagation through tree (with retargeting)
// - MutationRecord: async change notifications

// Essential References:
// 1. WHATWG HTML Living Standard §12 (DOM)
//    https://html.spec.whatwg.org/multipage/dom.html
// 2. WebIDL Specification
//    https://webidl.spec.whatwg.org/
// 3. CSSOM Specification
//    https://www.w3.org/TR/cssom-1/
// 4. CSSOM View Module
//    https://www.w3.org/TR/cssom-view-1/
// 5. 'Inside Blink' (Google Engineering Blog)
//    https://developer.chrome.com/blog/inside-blink/
// 6. 'Inside the Renderer' (WebKit.org)
//    https://webkit.org/blog/114/webcore-rendering-i-the-basics/
// 7. LayoutNG Architecture (Chrome)
//    https://chromium.googlesource.com/chromium/src/+/main/third_party/blink/renderer/core/layout/README.md
// 8. React Fiber Architecture
//    https://github.com/acdlite/react-fiber-architecture`,
        output: "DOM: 'I'm a specification, multiple trees, invalidation, and task queues. Master me, master the browser. 💡'",
        notes: "Close with comprehensive references. Emphasize that DOM is a specification. Mention all the trees. Reference LayoutNG, PaintNG, React Fiber. Leave learners with deep understanding and resources for further study.",
    },
];



