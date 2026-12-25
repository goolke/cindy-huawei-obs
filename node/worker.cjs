"use strict";
var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};

// node_modules/fast-xml-parser/lib/fxp.cjs
var require_fxp = __commonJS({
  "node_modules/fast-xml-parser/lib/fxp.cjs"(exports2, module2) {
    (() => {
      "use strict";
      var t = { d: (e2, n2) => {
        for (var i2 in n2) t.o(n2, i2) && !t.o(e2, i2) && Object.defineProperty(e2, i2, { enumerable: true, get: n2[i2] });
      }, o: (t2, e2) => Object.prototype.hasOwnProperty.call(t2, e2), r: (t2) => {
        "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(t2, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(t2, "__esModule", { value: true });
      } }, e = {};
      t.r(e), t.d(e, { XMLBuilder: () => pt, XMLParser: () => st, XMLValidator: () => xt });
      const n = ":A-Za-z_\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD", i = new RegExp("^[" + n + "][" + n + "\\-.\\d\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$");
      function s(t2, e2) {
        const n2 = [];
        let i2 = e2.exec(t2);
        for (; i2; ) {
          const s2 = [];
          s2.startIndex = e2.lastIndex - i2[0].length;
          const r2 = i2.length;
          for (let t3 = 0; t3 < r2; t3++) s2.push(i2[t3]);
          n2.push(s2), i2 = e2.exec(t2);
        }
        return n2;
      }
      const r = function(t2) {
        return !(null == i.exec(t2));
      }, o = { allowBooleanAttributes: false, unpairedTags: [] };
      function a(t2, e2) {
        e2 = Object.assign({}, o, e2);
        const n2 = [];
        let i2 = false, s2 = false;
        "\uFEFF" === t2[0] && (t2 = t2.substr(1));
        for (let r2 = 0; r2 < t2.length; r2++) if ("<" === t2[r2] && "?" === t2[r2 + 1]) {
          if (r2 += 2, r2 = u(t2, r2), r2.err) return r2;
        } else {
          if ("<" !== t2[r2]) {
            if (l(t2[r2])) continue;
            return m("InvalidChar", "char '" + t2[r2] + "' is not expected.", N(t2, r2));
          }
          {
            let o2 = r2;
            if (r2++, "!" === t2[r2]) {
              r2 = h(t2, r2);
              continue;
            }
            {
              let a2 = false;
              "/" === t2[r2] && (a2 = true, r2++);
              let d2 = "";
              for (; r2 < t2.length && ">" !== t2[r2] && " " !== t2[r2] && "	" !== t2[r2] && "\n" !== t2[r2] && "\r" !== t2[r2]; r2++) d2 += t2[r2];
              if (d2 = d2.trim(), "/" === d2[d2.length - 1] && (d2 = d2.substring(0, d2.length - 1), r2--), !b(d2)) {
                let e3;
                return e3 = 0 === d2.trim().length ? "Invalid space after '<'." : "Tag '" + d2 + "' is an invalid name.", m("InvalidTag", e3, N(t2, r2));
              }
              const p2 = f(t2, r2);
              if (false === p2) return m("InvalidAttr", "Attributes for '" + d2 + "' have open quote.", N(t2, r2));
              let c2 = p2.value;
              if (r2 = p2.index, "/" === c2[c2.length - 1]) {
                const n3 = r2 - c2.length;
                c2 = c2.substring(0, c2.length - 1);
                const s3 = g(c2, e2);
                if (true !== s3) return m(s3.err.code, s3.err.msg, N(t2, n3 + s3.err.line));
                i2 = true;
              } else if (a2) {
                if (!p2.tagClosed) return m("InvalidTag", "Closing tag '" + d2 + "' doesn't have proper closing.", N(t2, r2));
                if (c2.trim().length > 0) return m("InvalidTag", "Closing tag '" + d2 + "' can't have attributes or invalid starting.", N(t2, o2));
                if (0 === n2.length) return m("InvalidTag", "Closing tag '" + d2 + "' has not been opened.", N(t2, o2));
                {
                  const e3 = n2.pop();
                  if (d2 !== e3.tagName) {
                    let n3 = N(t2, e3.tagStartPos);
                    return m("InvalidTag", "Expected closing tag '" + e3.tagName + "' (opened in line " + n3.line + ", col " + n3.col + ") instead of closing tag '" + d2 + "'.", N(t2, o2));
                  }
                  0 == n2.length && (s2 = true);
                }
              } else {
                const a3 = g(c2, e2);
                if (true !== a3) return m(a3.err.code, a3.err.msg, N(t2, r2 - c2.length + a3.err.line));
                if (true === s2) return m("InvalidXml", "Multiple possible root nodes found.", N(t2, r2));
                -1 !== e2.unpairedTags.indexOf(d2) || n2.push({ tagName: d2, tagStartPos: o2 }), i2 = true;
              }
              for (r2++; r2 < t2.length; r2++) if ("<" === t2[r2]) {
                if ("!" === t2[r2 + 1]) {
                  r2++, r2 = h(t2, r2);
                  continue;
                }
                if ("?" !== t2[r2 + 1]) break;
                if (r2 = u(t2, ++r2), r2.err) return r2;
              } else if ("&" === t2[r2]) {
                const e3 = x(t2, r2);
                if (-1 == e3) return m("InvalidChar", "char '&' is not expected.", N(t2, r2));
                r2 = e3;
              } else if (true === s2 && !l(t2[r2])) return m("InvalidXml", "Extra text at the end", N(t2, r2));
              "<" === t2[r2] && r2--;
            }
          }
        }
        return i2 ? 1 == n2.length ? m("InvalidTag", "Unclosed tag '" + n2[0].tagName + "'.", N(t2, n2[0].tagStartPos)) : !(n2.length > 0) || m("InvalidXml", "Invalid '" + JSON.stringify(n2.map((t3) => t3.tagName), null, 4).replace(/\r?\n/g, "") + "' found.", { line: 1, col: 1 }) : m("InvalidXml", "Start tag expected.", 1);
      }
      function l(t2) {
        return " " === t2 || "	" === t2 || "\n" === t2 || "\r" === t2;
      }
      function u(t2, e2) {
        const n2 = e2;
        for (; e2 < t2.length; e2++) if ("?" == t2[e2] || " " == t2[e2]) {
          const i2 = t2.substr(n2, e2 - n2);
          if (e2 > 5 && "xml" === i2) return m("InvalidXml", "XML declaration allowed only at the start of the document.", N(t2, e2));
          if ("?" == t2[e2] && ">" == t2[e2 + 1]) {
            e2++;
            break;
          }
          continue;
        }
        return e2;
      }
      function h(t2, e2) {
        if (t2.length > e2 + 5 && "-" === t2[e2 + 1] && "-" === t2[e2 + 2]) {
          for (e2 += 3; e2 < t2.length; e2++) if ("-" === t2[e2] && "-" === t2[e2 + 1] && ">" === t2[e2 + 2]) {
            e2 += 2;
            break;
          }
        } else if (t2.length > e2 + 8 && "D" === t2[e2 + 1] && "O" === t2[e2 + 2] && "C" === t2[e2 + 3] && "T" === t2[e2 + 4] && "Y" === t2[e2 + 5] && "P" === t2[e2 + 6] && "E" === t2[e2 + 7]) {
          let n2 = 1;
          for (e2 += 8; e2 < t2.length; e2++) if ("<" === t2[e2]) n2++;
          else if (">" === t2[e2] && (n2--, 0 === n2)) break;
        } else if (t2.length > e2 + 9 && "[" === t2[e2 + 1] && "C" === t2[e2 + 2] && "D" === t2[e2 + 3] && "A" === t2[e2 + 4] && "T" === t2[e2 + 5] && "A" === t2[e2 + 6] && "[" === t2[e2 + 7]) {
          for (e2 += 8; e2 < t2.length; e2++) if ("]" === t2[e2] && "]" === t2[e2 + 1] && ">" === t2[e2 + 2]) {
            e2 += 2;
            break;
          }
        }
        return e2;
      }
      const d = '"', p = "'";
      function f(t2, e2) {
        let n2 = "", i2 = "", s2 = false;
        for (; e2 < t2.length; e2++) {
          if (t2[e2] === d || t2[e2] === p) "" === i2 ? i2 = t2[e2] : i2 !== t2[e2] || (i2 = "");
          else if (">" === t2[e2] && "" === i2) {
            s2 = true;
            break;
          }
          n2 += t2[e2];
        }
        return "" === i2 && { value: n2, index: e2, tagClosed: s2 };
      }
      const c = new RegExp(`(\\s*)([^\\s=]+)(\\s*=)?(\\s*(['"])(([\\s\\S])*?)\\5)?`, "g");
      function g(t2, e2) {
        const n2 = s(t2, c), i2 = {};
        for (let t3 = 0; t3 < n2.length; t3++) {
          if (0 === n2[t3][1].length) return m("InvalidAttr", "Attribute '" + n2[t3][2] + "' has no space in starting.", y(n2[t3]));
          if (void 0 !== n2[t3][3] && void 0 === n2[t3][4]) return m("InvalidAttr", "Attribute '" + n2[t3][2] + "' is without value.", y(n2[t3]));
          if (void 0 === n2[t3][3] && !e2.allowBooleanAttributes) return m("InvalidAttr", "boolean attribute '" + n2[t3][2] + "' is not allowed.", y(n2[t3]));
          const s2 = n2[t3][2];
          if (!E(s2)) return m("InvalidAttr", "Attribute '" + s2 + "' is an invalid name.", y(n2[t3]));
          if (i2.hasOwnProperty(s2)) return m("InvalidAttr", "Attribute '" + s2 + "' is repeated.", y(n2[t3]));
          i2[s2] = 1;
        }
        return true;
      }
      function x(t2, e2) {
        if (";" === t2[++e2]) return -1;
        if ("#" === t2[e2]) return function(t3, e3) {
          let n3 = /\d/;
          for ("x" === t3[e3] && (e3++, n3 = /[\da-fA-F]/); e3 < t3.length; e3++) {
            if (";" === t3[e3]) return e3;
            if (!t3[e3].match(n3)) break;
          }
          return -1;
        }(t2, ++e2);
        let n2 = 0;
        for (; e2 < t2.length; e2++, n2++) if (!(t2[e2].match(/\w/) && n2 < 20)) {
          if (";" === t2[e2]) break;
          return -1;
        }
        return e2;
      }
      function m(t2, e2, n2) {
        return { err: { code: t2, msg: e2, line: n2.line || n2, col: n2.col } };
      }
      function E(t2) {
        return r(t2);
      }
      function b(t2) {
        return r(t2);
      }
      function N(t2, e2) {
        const n2 = t2.substring(0, e2).split(/\r?\n/);
        return { line: n2.length, col: n2[n2.length - 1].length + 1 };
      }
      function y(t2) {
        return t2.startIndex + t2[1].length;
      }
      const T = { preserveOrder: false, attributeNamePrefix: "@_", attributesGroupName: false, textNodeName: "#text", ignoreAttributes: true, removeNSPrefix: false, allowBooleanAttributes: false, parseTagValue: true, parseAttributeValue: false, trimValues: true, cdataPropName: false, numberParseOptions: { hex: true, leadingZeros: true, eNotation: true }, tagValueProcessor: function(t2, e2) {
        return e2;
      }, attributeValueProcessor: function(t2, e2) {
        return e2;
      }, stopNodes: [], alwaysCreateTextNode: false, isArray: () => false, commentPropName: false, unpairedTags: [], processEntities: true, htmlEntities: false, ignoreDeclaration: false, ignorePiTags: false, transformTagName: false, transformAttributeName: false, updateTag: function(t2, e2, n2) {
        return t2;
      }, captureMetaData: false };
      function w(t2) {
        return "boolean" == typeof t2 ? { enabled: t2, maxEntitySize: 1e4, maxExpansionDepth: 10, maxTotalExpansions: 1e3, maxExpandedLength: 1e5, allowedTags: null, tagFilter: null } : "object" == typeof t2 && null !== t2 ? { enabled: false !== t2.enabled, maxEntitySize: t2.maxEntitySize ?? 1e4, maxExpansionDepth: t2.maxExpansionDepth ?? 10, maxTotalExpansions: t2.maxTotalExpansions ?? 1e3, maxExpandedLength: t2.maxExpandedLength ?? 1e5, allowedTags: t2.allowedTags ?? null, tagFilter: t2.tagFilter ?? null } : w(true);
      }
      const v = function(t2) {
        const e2 = Object.assign({}, T, t2);
        return e2.processEntities = w(e2.processEntities), e2;
      };
      let I;
      I = "function" != typeof Symbol ? "@@xmlMetadata" : Symbol("XML Node Metadata");
      class O {
        constructor(t2) {
          this.tagname = t2, this.child = [], this[":@"] = {};
        }
        add(t2, e2) {
          "__proto__" === t2 && (t2 = "#__proto__"), this.child.push({ [t2]: e2 });
        }
        addChild(t2, e2) {
          "__proto__" === t2.tagname && (t2.tagname = "#__proto__"), t2[":@"] && Object.keys(t2[":@"]).length > 0 ? this.child.push({ [t2.tagname]: t2.child, ":@": t2[":@"] }) : this.child.push({ [t2.tagname]: t2.child }), void 0 !== e2 && (this.child[this.child.length - 1][I] = { startIndex: e2 });
        }
        static getMetaDataSymbol() {
          return I;
        }
      }
      class P {
        constructor(t2) {
          this.suppressValidationErr = !t2, this.options = t2;
        }
        readDocType(t2, e2) {
          const n2 = {};
          if ("O" !== t2[e2 + 3] || "C" !== t2[e2 + 4] || "T" !== t2[e2 + 5] || "Y" !== t2[e2 + 6] || "P" !== t2[e2 + 7] || "E" !== t2[e2 + 8]) throw new Error("Invalid Tag instead of DOCTYPE");
          {
            e2 += 9;
            let i2 = 1, s2 = false, r2 = false, o2 = "";
            for (; e2 < t2.length; e2++) if ("<" !== t2[e2] || r2) if (">" === t2[e2]) {
              if (r2 ? "-" === t2[e2 - 1] && "-" === t2[e2 - 2] && (r2 = false, i2--) : i2--, 0 === i2) break;
            } else "[" === t2[e2] ? s2 = true : o2 += t2[e2];
            else {
              if (s2 && S(t2, "!ENTITY", e2)) {
                let i3, s3;
                if (e2 += 7, [i3, s3, e2] = this.readEntityExp(t2, e2 + 1, this.suppressValidationErr), -1 === s3.indexOf("&")) {
                  const t3 = i3.replace(/[.\-+*:]/g, "\\.");
                  n2[i3] = { regx: RegExp(`&${t3};`, "g"), val: s3 };
                }
              } else if (s2 && S(t2, "!ELEMENT", e2)) {
                e2 += 8;
                const { index: n3 } = this.readElementExp(t2, e2 + 1);
                e2 = n3;
              } else if (s2 && S(t2, "!ATTLIST", e2)) e2 += 8;
              else if (s2 && S(t2, "!NOTATION", e2)) {
                e2 += 9;
                const { index: n3 } = this.readNotationExp(t2, e2 + 1, this.suppressValidationErr);
                e2 = n3;
              } else {
                if (!S(t2, "!--", e2)) throw new Error("Invalid DOCTYPE");
                r2 = true;
              }
              i2++, o2 = "";
            }
            if (0 !== i2) throw new Error("Unclosed DOCTYPE");
          }
          return { entities: n2, i: e2 };
        }
        readEntityExp(t2, e2) {
          e2 = A(t2, e2);
          let n2 = "";
          for (; e2 < t2.length && !/\s/.test(t2[e2]) && '"' !== t2[e2] && "'" !== t2[e2]; ) n2 += t2[e2], e2++;
          if (C(n2), e2 = A(t2, e2), !this.suppressValidationErr) {
            if ("SYSTEM" === t2.substring(e2, e2 + 6).toUpperCase()) throw new Error("External entities are not supported");
            if ("%" === t2[e2]) throw new Error("Parameter entities are not supported");
          }
          let i2 = "";
          if ([e2, i2] = this.readIdentifierVal(t2, e2, "entity"), false !== this.options.enabled && this.options.maxEntitySize && i2.length > this.options.maxEntitySize) throw new Error(`Entity "${n2}" size (${i2.length}) exceeds maximum allowed size (${this.options.maxEntitySize})`);
          return [n2, i2, --e2];
        }
        readNotationExp(t2, e2) {
          e2 = A(t2, e2);
          let n2 = "";
          for (; e2 < t2.length && !/\s/.test(t2[e2]); ) n2 += t2[e2], e2++;
          !this.suppressValidationErr && C(n2), e2 = A(t2, e2);
          const i2 = t2.substring(e2, e2 + 6).toUpperCase();
          if (!this.suppressValidationErr && "SYSTEM" !== i2 && "PUBLIC" !== i2) throw new Error(`Expected SYSTEM or PUBLIC, found "${i2}"`);
          e2 += i2.length, e2 = A(t2, e2);
          let s2 = null, r2 = null;
          if ("PUBLIC" === i2) [e2, s2] = this.readIdentifierVal(t2, e2, "publicIdentifier"), '"' !== t2[e2 = A(t2, e2)] && "'" !== t2[e2] || ([e2, r2] = this.readIdentifierVal(t2, e2, "systemIdentifier"));
          else if ("SYSTEM" === i2 && ([e2, r2] = this.readIdentifierVal(t2, e2, "systemIdentifier"), !this.suppressValidationErr && !r2)) throw new Error("Missing mandatory system identifier for SYSTEM notation");
          return { notationName: n2, publicIdentifier: s2, systemIdentifier: r2, index: --e2 };
        }
        readIdentifierVal(t2, e2, n2) {
          let i2 = "";
          const s2 = t2[e2];
          if ('"' !== s2 && "'" !== s2) throw new Error(`Expected quoted string, found "${s2}"`);
          for (e2++; e2 < t2.length && t2[e2] !== s2; ) i2 += t2[e2], e2++;
          if (t2[e2] !== s2) throw new Error(`Unterminated ${n2} value`);
          return [++e2, i2];
        }
        readElementExp(t2, e2) {
          e2 = A(t2, e2);
          let n2 = "";
          for (; e2 < t2.length && !/\s/.test(t2[e2]); ) n2 += t2[e2], e2++;
          if (!this.suppressValidationErr && !r(n2)) throw new Error(`Invalid element name: "${n2}"`);
          let i2 = "";
          if ("E" === t2[e2 = A(t2, e2)] && S(t2, "MPTY", e2)) e2 += 4;
          else if ("A" === t2[e2] && S(t2, "NY", e2)) e2 += 2;
          else if ("(" === t2[e2]) {
            for (e2++; e2 < t2.length && ")" !== t2[e2]; ) i2 += t2[e2], e2++;
            if (")" !== t2[e2]) throw new Error("Unterminated content model");
          } else if (!this.suppressValidationErr) throw new Error(`Invalid Element Expression, found "${t2[e2]}"`);
          return { elementName: n2, contentModel: i2.trim(), index: e2 };
        }
        readAttlistExp(t2, e2) {
          e2 = A(t2, e2);
          let n2 = "";
          for (; e2 < t2.length && !/\s/.test(t2[e2]); ) n2 += t2[e2], e2++;
          C(n2), e2 = A(t2, e2);
          let i2 = "";
          for (; e2 < t2.length && !/\s/.test(t2[e2]); ) i2 += t2[e2], e2++;
          if (!C(i2)) throw new Error(`Invalid attribute name: "${i2}"`);
          e2 = A(t2, e2);
          let s2 = "";
          if ("NOTATION" === t2.substring(e2, e2 + 8).toUpperCase()) {
            if (s2 = "NOTATION", "(" !== t2[e2 = A(t2, e2 += 8)]) throw new Error(`Expected '(', found "${t2[e2]}"`);
            e2++;
            let n3 = [];
            for (; e2 < t2.length && ")" !== t2[e2]; ) {
              let i3 = "";
              for (; e2 < t2.length && "|" !== t2[e2] && ")" !== t2[e2]; ) i3 += t2[e2], e2++;
              if (i3 = i3.trim(), !C(i3)) throw new Error(`Invalid notation name: "${i3}"`);
              n3.push(i3), "|" === t2[e2] && (e2++, e2 = A(t2, e2));
            }
            if (")" !== t2[e2]) throw new Error("Unterminated list of notations");
            e2++, s2 += " (" + n3.join("|") + ")";
          } else {
            for (; e2 < t2.length && !/\s/.test(t2[e2]); ) s2 += t2[e2], e2++;
            const n3 = ["CDATA", "ID", "IDREF", "IDREFS", "ENTITY", "ENTITIES", "NMTOKEN", "NMTOKENS"];
            if (!this.suppressValidationErr && !n3.includes(s2.toUpperCase())) throw new Error(`Invalid attribute type: "${s2}"`);
          }
          e2 = A(t2, e2);
          let r2 = "";
          return "#REQUIRED" === t2.substring(e2, e2 + 8).toUpperCase() ? (r2 = "#REQUIRED", e2 += 8) : "#IMPLIED" === t2.substring(e2, e2 + 7).toUpperCase() ? (r2 = "#IMPLIED", e2 += 7) : [e2, r2] = this.readIdentifierVal(t2, e2, "ATTLIST"), { elementName: n2, attributeName: i2, attributeType: s2, defaultValue: r2, index: e2 };
        }
      }
      const A = (t2, e2) => {
        for (; e2 < t2.length && /\s/.test(t2[e2]); ) e2++;
        return e2;
      };
      function S(t2, e2, n2) {
        for (let i2 = 0; i2 < e2.length; i2++) if (e2[i2] !== t2[n2 + i2 + 1]) return false;
        return true;
      }
      function C(t2) {
        if (r(t2)) return t2;
        throw new Error(`Invalid entity name ${t2}`);
      }
      const $ = /^[-+]?0x[a-fA-F0-9]+$/, V = /^([\-\+])?(0*)([0-9]*(\.[0-9]*)?)$/, D = { hex: true, leadingZeros: true, decimalPoint: ".", eNotation: true };
      const L = /^([-+])?(0*)(\d*(\.\d*)?[eE][-\+]?\d+)$/;
      function F(t2) {
        return "function" == typeof t2 ? t2 : Array.isArray(t2) ? (e2) => {
          for (const n2 of t2) {
            if ("string" == typeof n2 && e2 === n2) return true;
            if (n2 instanceof RegExp && n2.test(e2)) return true;
          }
        } : () => false;
      }
      class j {
        constructor(t2) {
          if (this.options = t2, this.currentNode = null, this.tagsNodeStack = [], this.docTypeEntities = {}, this.lastEntities = { apos: { regex: /&(apos|#39|#x27);/g, val: "'" }, gt: { regex: /&(gt|#62|#x3E);/g, val: ">" }, lt: { regex: /&(lt|#60|#x3C);/g, val: "<" }, quot: { regex: /&(quot|#34|#x22);/g, val: '"' } }, this.ampEntity = { regex: /&(amp|#38|#x26);/g, val: "&" }, this.htmlEntities = { space: { regex: /&(nbsp|#160);/g, val: " " }, cent: { regex: /&(cent|#162);/g, val: "\xA2" }, pound: { regex: /&(pound|#163);/g, val: "\xA3" }, yen: { regex: /&(yen|#165);/g, val: "\xA5" }, euro: { regex: /&(euro|#8364);/g, val: "\u20AC" }, copyright: { regex: /&(copy|#169);/g, val: "\xA9" }, reg: { regex: /&(reg|#174);/g, val: "\xAE" }, inr: { regex: /&(inr|#8377);/g, val: "\u20B9" }, num_dec: { regex: /&#([0-9]{1,7});/g, val: (t3, e2) => Q(e2, 10, "&#") }, num_hex: { regex: /&#x([0-9a-fA-F]{1,6});/g, val: (t3, e2) => Q(e2, 16, "&#x") } }, this.addExternalEntities = M, this.parseXml = R, this.parseTextData = _, this.resolveNameSpace = k, this.buildAttributesMap = B, this.isItStopNode = z, this.replaceEntitiesValue = G, this.readStopNodeData = Z, this.saveTextToParentTag = X, this.addChild = Y, this.ignoreAttributesFn = F(this.options.ignoreAttributes), this.entityExpansionCount = 0, this.currentExpandedLength = 0, this.options.stopNodes && this.options.stopNodes.length > 0) {
            this.stopNodesExact = /* @__PURE__ */ new Set(), this.stopNodesWildcard = /* @__PURE__ */ new Set();
            for (let t3 = 0; t3 < this.options.stopNodes.length; t3++) {
              const e2 = this.options.stopNodes[t3];
              "string" == typeof e2 && (e2.startsWith("*.") ? this.stopNodesWildcard.add(e2.substring(2)) : this.stopNodesExact.add(e2));
            }
          }
        }
      }
      function M(t2) {
        const e2 = Object.keys(t2);
        for (let n2 = 0; n2 < e2.length; n2++) {
          const i2 = e2[n2], s2 = i2.replace(/[.\-+*:]/g, "\\.");
          this.lastEntities[i2] = { regex: new RegExp("&" + s2 + ";", "g"), val: t2[i2] };
        }
      }
      function _(t2, e2, n2, i2, s2, r2, o2) {
        if (void 0 !== t2 && (this.options.trimValues && !i2 && (t2 = t2.trim()), t2.length > 0)) {
          o2 || (t2 = this.replaceEntitiesValue(t2, e2, n2));
          const i3 = this.options.tagValueProcessor(e2, t2, n2, s2, r2);
          return null == i3 ? t2 : typeof i3 != typeof t2 || i3 !== t2 ? i3 : this.options.trimValues || t2.trim() === t2 ? K(t2, this.options.parseTagValue, this.options.numberParseOptions) : t2;
        }
      }
      function k(t2) {
        if (this.options.removeNSPrefix) {
          const e2 = t2.split(":"), n2 = "/" === t2.charAt(0) ? "/" : "";
          if ("xmlns" === e2[0]) return "";
          2 === e2.length && (t2 = n2 + e2[1]);
        }
        return t2;
      }
      const U = new RegExp(`([^\\s=]+)\\s*(=\\s*(['"])([\\s\\S]*?)\\3)?`, "gm");
      function B(t2, e2, n2) {
        if (true !== this.options.ignoreAttributes && "string" == typeof t2) {
          const i2 = s(t2, U), r2 = i2.length, o2 = {};
          for (let t3 = 0; t3 < r2; t3++) {
            const s2 = this.resolveNameSpace(i2[t3][1]);
            if (this.ignoreAttributesFn(s2, e2)) continue;
            let r3 = i2[t3][4], a2 = this.options.attributeNamePrefix + s2;
            if (s2.length) if (this.options.transformAttributeName && (a2 = this.options.transformAttributeName(a2)), "__proto__" === a2 && (a2 = "#__proto__"), void 0 !== r3) {
              this.options.trimValues && (r3 = r3.trim()), r3 = this.replaceEntitiesValue(r3, n2, e2);
              const t4 = this.options.attributeValueProcessor(s2, r3, e2);
              o2[a2] = null == t4 ? r3 : typeof t4 != typeof r3 || t4 !== r3 ? t4 : K(r3, this.options.parseAttributeValue, this.options.numberParseOptions);
            } else this.options.allowBooleanAttributes && (o2[a2] = true);
          }
          if (!Object.keys(o2).length) return;
          if (this.options.attributesGroupName) {
            const t3 = {};
            return t3[this.options.attributesGroupName] = o2, t3;
          }
          return o2;
        }
      }
      const R = function(t2) {
        t2 = t2.replace(/\r\n?/g, "\n");
        const e2 = new O("!xml");
        let n2 = e2, i2 = "", s2 = "";
        this.entityExpansionCount = 0, this.currentExpandedLength = 0;
        const r2 = new P(this.options.processEntities);
        for (let o2 = 0; o2 < t2.length; o2++) if ("<" === t2[o2]) if ("/" === t2[o2 + 1]) {
          const e3 = W(t2, ">", o2, "Closing Tag is not closed.");
          let r3 = t2.substring(o2 + 2, e3).trim();
          if (this.options.removeNSPrefix) {
            const t3 = r3.indexOf(":");
            -1 !== t3 && (r3 = r3.substr(t3 + 1));
          }
          this.options.transformTagName && (r3 = this.options.transformTagName(r3)), n2 && (i2 = this.saveTextToParentTag(i2, n2, s2));
          const a2 = s2.substring(s2.lastIndexOf(".") + 1);
          if (r3 && -1 !== this.options.unpairedTags.indexOf(r3)) throw new Error(`Unpaired tag can not be used as closing tag: </${r3}>`);
          let l2 = 0;
          a2 && -1 !== this.options.unpairedTags.indexOf(a2) ? (l2 = s2.lastIndexOf(".", s2.lastIndexOf(".") - 1), this.tagsNodeStack.pop()) : l2 = s2.lastIndexOf("."), s2 = s2.substring(0, l2), n2 = this.tagsNodeStack.pop(), i2 = "", o2 = e3;
        } else if ("?" === t2[o2 + 1]) {
          let e3 = q(t2, o2, false, "?>");
          if (!e3) throw new Error("Pi Tag is not closed.");
          if (i2 = this.saveTextToParentTag(i2, n2, s2), this.options.ignoreDeclaration && "?xml" === e3.tagName || this.options.ignorePiTags) ;
          else {
            const t3 = new O(e3.tagName);
            t3.add(this.options.textNodeName, ""), e3.tagName !== e3.tagExp && e3.attrExpPresent && (t3[":@"] = this.buildAttributesMap(e3.tagExp, s2, e3.tagName)), this.addChild(n2, t3, s2, o2);
          }
          o2 = e3.closeIndex + 1;
        } else if ("!--" === t2.substr(o2 + 1, 3)) {
          const e3 = W(t2, "-->", o2 + 4, "Comment is not closed.");
          if (this.options.commentPropName) {
            const r3 = t2.substring(o2 + 4, e3 - 2);
            i2 = this.saveTextToParentTag(i2, n2, s2), n2.add(this.options.commentPropName, [{ [this.options.textNodeName]: r3 }]);
          }
          o2 = e3;
        } else if ("!D" === t2.substr(o2 + 1, 2)) {
          const e3 = r2.readDocType(t2, o2);
          this.docTypeEntities = e3.entities, o2 = e3.i;
        } else if ("![" === t2.substr(o2 + 1, 2)) {
          const e3 = W(t2, "]]>", o2, "CDATA is not closed.") - 2, r3 = t2.substring(o2 + 9, e3);
          i2 = this.saveTextToParentTag(i2, n2, s2);
          let a2 = this.parseTextData(r3, n2.tagname, s2, true, false, true, true);
          null == a2 && (a2 = ""), this.options.cdataPropName ? n2.add(this.options.cdataPropName, [{ [this.options.textNodeName]: r3 }]) : n2.add(this.options.textNodeName, a2), o2 = e3 + 2;
        } else {
          let r3 = q(t2, o2, this.options.removeNSPrefix), a2 = r3.tagName;
          const l2 = r3.rawTagName;
          let u2 = r3.tagExp, h2 = r3.attrExpPresent, d2 = r3.closeIndex;
          if (this.options.transformTagName) {
            const t3 = this.options.transformTagName(a2);
            u2 === a2 && (u2 = t3), a2 = t3;
          }
          n2 && i2 && "!xml" !== n2.tagname && (i2 = this.saveTextToParentTag(i2, n2, s2, false));
          const p2 = n2;
          p2 && -1 !== this.options.unpairedTags.indexOf(p2.tagname) && (n2 = this.tagsNodeStack.pop(), s2 = s2.substring(0, s2.lastIndexOf("."))), a2 !== e2.tagname && (s2 += s2 ? "." + a2 : a2);
          const f2 = o2;
          if (this.isItStopNode(this.stopNodesExact, this.stopNodesWildcard, s2, a2)) {
            let e3 = "";
            if (u2.length > 0 && u2.lastIndexOf("/") === u2.length - 1) "/" === a2[a2.length - 1] ? (a2 = a2.substr(0, a2.length - 1), s2 = s2.substr(0, s2.length - 1), u2 = a2) : u2 = u2.substr(0, u2.length - 1), o2 = r3.closeIndex;
            else if (-1 !== this.options.unpairedTags.indexOf(a2)) o2 = r3.closeIndex;
            else {
              const n3 = this.readStopNodeData(t2, l2, d2 + 1);
              if (!n3) throw new Error(`Unexpected end of ${l2}`);
              o2 = n3.i, e3 = n3.tagContent;
            }
            const i3 = new O(a2);
            a2 !== u2 && h2 && (i3[":@"] = this.buildAttributesMap(u2, s2, a2)), e3 && (e3 = this.parseTextData(e3, a2, s2, true, h2, true, true)), s2 = s2.substr(0, s2.lastIndexOf(".")), i3.add(this.options.textNodeName, e3), this.addChild(n2, i3, s2, f2);
          } else {
            if (u2.length > 0 && u2.lastIndexOf("/") === u2.length - 1) {
              if ("/" === a2[a2.length - 1] ? (a2 = a2.substr(0, a2.length - 1), s2 = s2.substr(0, s2.length - 1), u2 = a2) : u2 = u2.substr(0, u2.length - 1), this.options.transformTagName) {
                const t4 = this.options.transformTagName(a2);
                u2 === a2 && (u2 = t4), a2 = t4;
              }
              const t3 = new O(a2);
              a2 !== u2 && h2 && (t3[":@"] = this.buildAttributesMap(u2, s2, a2)), this.addChild(n2, t3, s2, f2), s2 = s2.substr(0, s2.lastIndexOf("."));
            } else {
              const t3 = new O(a2);
              this.tagsNodeStack.push(n2), a2 !== u2 && h2 && (t3[":@"] = this.buildAttributesMap(u2, s2, a2)), this.addChild(n2, t3, s2, f2), n2 = t3;
            }
            i2 = "", o2 = d2;
          }
        }
        else i2 += t2[o2];
        return e2.child;
      };
      function Y(t2, e2, n2, i2) {
        this.options.captureMetaData || (i2 = void 0);
        const s2 = this.options.updateTag(e2.tagname, n2, e2[":@"]);
        false === s2 || ("string" == typeof s2 ? (e2.tagname = s2, t2.addChild(e2, i2)) : t2.addChild(e2, i2));
      }
      const G = function(t2, e2, n2) {
        if (-1 === t2.indexOf("&")) return t2;
        const i2 = this.options.processEntities;
        if (!i2.enabled) return t2;
        if (i2.allowedTags && !i2.allowedTags.includes(e2)) return t2;
        if (i2.tagFilter && !i2.tagFilter(e2, n2)) return t2;
        for (let e3 in this.docTypeEntities) {
          const n3 = this.docTypeEntities[e3], s2 = t2.match(n3.regx);
          if (s2) {
            if (this.entityExpansionCount += s2.length, i2.maxTotalExpansions && this.entityExpansionCount > i2.maxTotalExpansions) throw new Error(`Entity expansion limit exceeded: ${this.entityExpansionCount} > ${i2.maxTotalExpansions}`);
            const e4 = t2.length;
            if (t2 = t2.replace(n3.regx, n3.val), i2.maxExpandedLength && (this.currentExpandedLength += t2.length - e4, this.currentExpandedLength > i2.maxExpandedLength)) throw new Error(`Total expanded content size exceeded: ${this.currentExpandedLength} > ${i2.maxExpandedLength}`);
          }
        }
        if (-1 === t2.indexOf("&")) return t2;
        for (let e3 in this.lastEntities) {
          const n3 = this.lastEntities[e3];
          t2 = t2.replace(n3.regex, n3.val);
        }
        if (-1 === t2.indexOf("&")) return t2;
        if (this.options.htmlEntities) for (let e3 in this.htmlEntities) {
          const n3 = this.htmlEntities[e3];
          t2 = t2.replace(n3.regex, n3.val);
        }
        return t2.replace(this.ampEntity.regex, this.ampEntity.val);
      };
      function X(t2, e2, n2, i2) {
        return t2 && (void 0 === i2 && (i2 = 0 === e2.child.length), void 0 !== (t2 = this.parseTextData(t2, e2.tagname, n2, false, !!e2[":@"] && 0 !== Object.keys(e2[":@"]).length, i2)) && "" !== t2 && e2.add(this.options.textNodeName, t2), t2 = ""), t2;
      }
      function z(t2, e2, n2, i2) {
        return !(!e2 || !e2.has(i2)) || !(!t2 || !t2.has(n2));
      }
      function W(t2, e2, n2, i2) {
        const s2 = t2.indexOf(e2, n2);
        if (-1 === s2) throw new Error(i2);
        return s2 + e2.length - 1;
      }
      function q(t2, e2, n2, i2 = ">") {
        const s2 = function(t3, e3, n3 = ">") {
          let i3, s3 = "";
          for (let r3 = e3; r3 < t3.length; r3++) {
            let e4 = t3[r3];
            if (i3) e4 === i3 && (i3 = "");
            else if ('"' === e4 || "'" === e4) i3 = e4;
            else if (e4 === n3[0]) {
              if (!n3[1]) return { data: s3, index: r3 };
              if (t3[r3 + 1] === n3[1]) return { data: s3, index: r3 };
            } else "	" === e4 && (e4 = " ");
            s3 += e4;
          }
        }(t2, e2 + 1, i2);
        if (!s2) return;
        let r2 = s2.data;
        const o2 = s2.index, a2 = r2.search(/\s/);
        let l2 = r2, u2 = true;
        -1 !== a2 && (l2 = r2.substring(0, a2), r2 = r2.substring(a2 + 1).trimStart());
        const h2 = l2;
        if (n2) {
          const t3 = l2.indexOf(":");
          -1 !== t3 && (l2 = l2.substr(t3 + 1), u2 = l2 !== s2.data.substr(t3 + 1));
        }
        return { tagName: l2, tagExp: r2, closeIndex: o2, attrExpPresent: u2, rawTagName: h2 };
      }
      function Z(t2, e2, n2) {
        const i2 = n2;
        let s2 = 1;
        for (; n2 < t2.length; n2++) if ("<" === t2[n2]) if ("/" === t2[n2 + 1]) {
          const r2 = W(t2, ">", n2, `${e2} is not closed`);
          if (t2.substring(n2 + 2, r2).trim() === e2 && (s2--, 0 === s2)) return { tagContent: t2.substring(i2, n2), i: r2 };
          n2 = r2;
        } else if ("?" === t2[n2 + 1]) n2 = W(t2, "?>", n2 + 1, "StopNode is not closed.");
        else if ("!--" === t2.substr(n2 + 1, 3)) n2 = W(t2, "-->", n2 + 3, "StopNode is not closed.");
        else if ("![" === t2.substr(n2 + 1, 2)) n2 = W(t2, "]]>", n2, "StopNode is not closed.") - 2;
        else {
          const i3 = q(t2, n2, ">");
          i3 && ((i3 && i3.tagName) === e2 && "/" !== i3.tagExp[i3.tagExp.length - 1] && s2++, n2 = i3.closeIndex);
        }
      }
      function K(t2, e2, n2) {
        if (e2 && "string" == typeof t2) {
          const e3 = t2.trim();
          return "true" === e3 || "false" !== e3 && function(t3, e4 = {}) {
            if (e4 = Object.assign({}, D, e4), !t3 || "string" != typeof t3) return t3;
            let n3 = t3.trim();
            if (void 0 !== e4.skipLike && e4.skipLike.test(n3)) return t3;
            if ("0" === t3) return 0;
            if (e4.hex && $.test(n3)) return function(t4) {
              if (parseInt) return parseInt(t4, 16);
              if (Number.parseInt) return Number.parseInt(t4, 16);
              if (window && window.parseInt) return window.parseInt(t4, 16);
              throw new Error("parseInt, Number.parseInt, window.parseInt are not supported");
            }(n3);
            if (n3.includes("e") || n3.includes("E")) return function(t4, e5, n4) {
              if (!n4.eNotation) return t4;
              const i3 = e5.match(L);
              if (i3) {
                let s2 = i3[1] || "";
                const r2 = -1 === i3[3].indexOf("e") ? "E" : "e", o2 = i3[2], a2 = s2 ? t4[o2.length + 1] === r2 : t4[o2.length] === r2;
                return o2.length > 1 && a2 ? t4 : 1 !== o2.length || !i3[3].startsWith(`.${r2}`) && i3[3][0] !== r2 ? n4.leadingZeros && !a2 ? (e5 = (i3[1] || "") + i3[3], Number(e5)) : t4 : Number(e5);
              }
              return t4;
            }(t3, n3, e4);
            {
              const s2 = V.exec(n3);
              if (s2) {
                const r2 = s2[1] || "", o2 = s2[2];
                let a2 = (i2 = s2[3]) && -1 !== i2.indexOf(".") ? ("." === (i2 = i2.replace(/0+$/, "")) ? i2 = "0" : "." === i2[0] ? i2 = "0" + i2 : "." === i2[i2.length - 1] && (i2 = i2.substring(0, i2.length - 1)), i2) : i2;
                const l2 = r2 ? "." === t3[o2.length + 1] : "." === t3[o2.length];
                if (!e4.leadingZeros && (o2.length > 1 || 1 === o2.length && !l2)) return t3;
                {
                  const i3 = Number(n3), s3 = String(i3);
                  if (0 === i3) return i3;
                  if (-1 !== s3.search(/[eE]/)) return e4.eNotation ? i3 : t3;
                  if (-1 !== n3.indexOf(".")) return "0" === s3 || s3 === a2 || s3 === `${r2}${a2}` ? i3 : t3;
                  let l3 = o2 ? a2 : n3;
                  return o2 ? l3 === s3 || r2 + l3 === s3 ? i3 : t3 : l3 === s3 || l3 === r2 + s3 ? i3 : t3;
                }
              }
              return t3;
            }
            var i2;
          }(t2, n2);
        }
        return void 0 !== t2 ? t2 : "";
      }
      function Q(t2, e2, n2) {
        const i2 = Number.parseInt(t2, e2);
        return i2 >= 0 && i2 <= 1114111 ? String.fromCodePoint(i2) : n2 + t2 + ";";
      }
      const J = O.getMetaDataSymbol();
      function H(t2, e2) {
        return tt(t2, e2);
      }
      function tt(t2, e2, n2) {
        let i2;
        const s2 = {};
        for (let r2 = 0; r2 < t2.length; r2++) {
          const o2 = t2[r2], a2 = et(o2);
          let l2 = "";
          if (l2 = void 0 === n2 ? a2 : n2 + "." + a2, a2 === e2.textNodeName) void 0 === i2 ? i2 = o2[a2] : i2 += "" + o2[a2];
          else {
            if (void 0 === a2) continue;
            if (o2[a2]) {
              let t3 = tt(o2[a2], e2, l2);
              const n3 = it(t3, e2);
              void 0 !== o2[J] && (t3[J] = o2[J]), o2[":@"] ? nt(t3, o2[":@"], l2, e2) : 1 !== Object.keys(t3).length || void 0 === t3[e2.textNodeName] || e2.alwaysCreateTextNode ? 0 === Object.keys(t3).length && (e2.alwaysCreateTextNode ? t3[e2.textNodeName] = "" : t3 = "") : t3 = t3[e2.textNodeName], void 0 !== s2[a2] && s2.hasOwnProperty(a2) ? (Array.isArray(s2[a2]) || (s2[a2] = [s2[a2]]), s2[a2].push(t3)) : e2.isArray(a2, l2, n3) ? s2[a2] = [t3] : s2[a2] = t3;
            }
          }
        }
        return "string" == typeof i2 ? i2.length > 0 && (s2[e2.textNodeName] = i2) : void 0 !== i2 && (s2[e2.textNodeName] = i2), s2;
      }
      function et(t2) {
        const e2 = Object.keys(t2);
        for (let t3 = 0; t3 < e2.length; t3++) {
          const n2 = e2[t3];
          if (":@" !== n2) return n2;
        }
      }
      function nt(t2, e2, n2, i2) {
        if (e2) {
          const s2 = Object.keys(e2), r2 = s2.length;
          for (let o2 = 0; o2 < r2; o2++) {
            const r3 = s2[o2];
            i2.isArray(r3, n2 + "." + r3, true, true) ? t2[r3] = [e2[r3]] : t2[r3] = e2[r3];
          }
        }
      }
      function it(t2, e2) {
        const { textNodeName: n2 } = e2, i2 = Object.keys(t2).length;
        return 0 === i2 || !(1 !== i2 || !t2[n2] && "boolean" != typeof t2[n2] && 0 !== t2[n2]);
      }
      class st {
        constructor(t2) {
          this.externalEntities = {}, this.options = v(t2);
        }
        parse(t2, e2) {
          if ("string" != typeof t2 && t2.toString) t2 = t2.toString();
          else if ("string" != typeof t2) throw new Error("XML data is accepted in String or Bytes[] form.");
          if (e2) {
            true === e2 && (e2 = {});
            const n3 = a(t2, e2);
            if (true !== n3) throw Error(`${n3.err.msg}:${n3.err.line}:${n3.err.col}`);
          }
          const n2 = new j(this.options);
          n2.addExternalEntities(this.externalEntities);
          const i2 = n2.parseXml(t2);
          return this.options.preserveOrder || void 0 === i2 ? i2 : H(i2, this.options);
        }
        addEntity(t2, e2) {
          if (-1 !== e2.indexOf("&")) throw new Error("Entity value can't have '&'");
          if (-1 !== t2.indexOf("&") || -1 !== t2.indexOf(";")) throw new Error("An entity must be set without '&' and ';'. Eg. use '#xD' for '&#xD;'");
          if ("&" === e2) throw new Error("An entity with value '&' is not permitted");
          this.externalEntities[t2] = e2;
        }
        static getMetaDataSymbol() {
          return O.getMetaDataSymbol();
        }
      }
      function rt(t2, e2) {
        let n2 = "";
        return e2.format && e2.indentBy.length > 0 && (n2 = "\n"), ot(t2, e2, "", n2);
      }
      function ot(t2, e2, n2, i2) {
        let s2 = "", r2 = false;
        for (let o2 = 0; o2 < t2.length; o2++) {
          const a2 = t2[o2], l2 = at(a2);
          if (void 0 === l2) continue;
          let u2 = "";
          if (u2 = 0 === n2.length ? l2 : `${n2}.${l2}`, l2 === e2.textNodeName) {
            let t3 = a2[l2];
            ut(u2, e2) || (t3 = e2.tagValueProcessor(l2, t3), t3 = ht(t3, e2)), r2 && (s2 += i2), s2 += t3, r2 = false;
            continue;
          }
          if (l2 === e2.cdataPropName) {
            r2 && (s2 += i2), s2 += `<![CDATA[${a2[l2][0][e2.textNodeName]}]]>`, r2 = false;
            continue;
          }
          if (l2 === e2.commentPropName) {
            s2 += i2 + `<!--${a2[l2][0][e2.textNodeName]}-->`, r2 = true;
            continue;
          }
          if ("?" === l2[0]) {
            const t3 = lt(a2[":@"], e2), n3 = "?xml" === l2 ? "" : i2;
            let o3 = a2[l2][0][e2.textNodeName];
            o3 = 0 !== o3.length ? " " + o3 : "", s2 += n3 + `<${l2}${o3}${t3}?>`, r2 = true;
            continue;
          }
          let h2 = i2;
          "" !== h2 && (h2 += e2.indentBy);
          const d2 = i2 + `<${l2}${lt(a2[":@"], e2)}`, p2 = ot(a2[l2], e2, u2, h2);
          -1 !== e2.unpairedTags.indexOf(l2) ? e2.suppressUnpairedNode ? s2 += d2 + ">" : s2 += d2 + "/>" : p2 && 0 !== p2.length || !e2.suppressEmptyNode ? p2 && p2.endsWith(">") ? s2 += d2 + `>${p2}${i2}</${l2}>` : (s2 += d2 + ">", p2 && "" !== i2 && (p2.includes("/>") || p2.includes("</")) ? s2 += i2 + e2.indentBy + p2 + i2 : s2 += p2, s2 += `</${l2}>`) : s2 += d2 + "/>", r2 = true;
        }
        return s2;
      }
      function at(t2) {
        const e2 = Object.keys(t2);
        for (let n2 = 0; n2 < e2.length; n2++) {
          const i2 = e2[n2];
          if (t2.hasOwnProperty(i2) && ":@" !== i2) return i2;
        }
      }
      function lt(t2, e2) {
        let n2 = "";
        if (t2 && !e2.ignoreAttributes) for (let i2 in t2) {
          if (!t2.hasOwnProperty(i2)) continue;
          let s2 = e2.attributeValueProcessor(i2, t2[i2]);
          s2 = ht(s2, e2), true === s2 && e2.suppressBooleanAttributes ? n2 += ` ${i2.substr(e2.attributeNamePrefix.length)}` : n2 += ` ${i2.substr(e2.attributeNamePrefix.length)}="${s2}"`;
        }
        return n2;
      }
      function ut(t2, e2) {
        let n2 = (t2 = t2.substr(0, t2.length - e2.textNodeName.length - 1)).substr(t2.lastIndexOf(".") + 1);
        for (let i2 in e2.stopNodes) if (e2.stopNodes[i2] === t2 || e2.stopNodes[i2] === "*." + n2) return true;
        return false;
      }
      function ht(t2, e2) {
        if (t2 && t2.length > 0 && e2.processEntities) for (let n2 = 0; n2 < e2.entities.length; n2++) {
          const i2 = e2.entities[n2];
          t2 = t2.replace(i2.regex, i2.val);
        }
        return t2;
      }
      const dt = { attributeNamePrefix: "@_", attributesGroupName: false, textNodeName: "#text", ignoreAttributes: true, cdataPropName: false, format: false, indentBy: "  ", suppressEmptyNode: false, suppressUnpairedNode: true, suppressBooleanAttributes: true, tagValueProcessor: function(t2, e2) {
        return e2;
      }, attributeValueProcessor: function(t2, e2) {
        return e2;
      }, preserveOrder: false, commentPropName: false, unpairedTags: [], entities: [{ regex: new RegExp("&", "g"), val: "&amp;" }, { regex: new RegExp(">", "g"), val: "&gt;" }, { regex: new RegExp("<", "g"), val: "&lt;" }, { regex: new RegExp("'", "g"), val: "&apos;" }, { regex: new RegExp('"', "g"), val: "&quot;" }], processEntities: true, stopNodes: [], oneListGroup: false };
      function pt(t2) {
        this.options = Object.assign({}, dt, t2), true === this.options.ignoreAttributes || this.options.attributesGroupName ? this.isAttribute = function() {
          return false;
        } : (this.ignoreAttributesFn = F(this.options.ignoreAttributes), this.attrPrefixLen = this.options.attributeNamePrefix.length, this.isAttribute = gt), this.processTextOrObjNode = ft, this.options.format ? (this.indentate = ct, this.tagEndChar = ">\n", this.newLine = "\n") : (this.indentate = function() {
          return "";
        }, this.tagEndChar = ">", this.newLine = "");
      }
      function ft(t2, e2, n2, i2) {
        const s2 = this.j2x(t2, n2 + 1, i2.concat(e2));
        return void 0 !== t2[this.options.textNodeName] && 1 === Object.keys(t2).length ? this.buildTextValNode(t2[this.options.textNodeName], e2, s2.attrStr, n2) : this.buildObjectNode(s2.val, e2, s2.attrStr, n2);
      }
      function ct(t2) {
        return this.options.indentBy.repeat(t2);
      }
      function gt(t2) {
        return !(!t2.startsWith(this.options.attributeNamePrefix) || t2 === this.options.textNodeName) && t2.substr(this.attrPrefixLen);
      }
      pt.prototype.build = function(t2) {
        return this.options.preserveOrder ? rt(t2, this.options) : (Array.isArray(t2) && this.options.arrayNodeName && this.options.arrayNodeName.length > 1 && (t2 = { [this.options.arrayNodeName]: t2 }), this.j2x(t2, 0, []).val);
      }, pt.prototype.j2x = function(t2, e2, n2) {
        let i2 = "", s2 = "";
        const r2 = n2.join(".");
        for (let o2 in t2) if (Object.prototype.hasOwnProperty.call(t2, o2)) if (void 0 === t2[o2]) this.isAttribute(o2) && (s2 += "");
        else if (null === t2[o2]) this.isAttribute(o2) || o2 === this.options.cdataPropName ? s2 += "" : "?" === o2[0] ? s2 += this.indentate(e2) + "<" + o2 + "?" + this.tagEndChar : s2 += this.indentate(e2) + "<" + o2 + "/" + this.tagEndChar;
        else if (t2[o2] instanceof Date) s2 += this.buildTextValNode(t2[o2], o2, "", e2);
        else if ("object" != typeof t2[o2]) {
          const n3 = this.isAttribute(o2);
          if (n3 && !this.ignoreAttributesFn(n3, r2)) i2 += this.buildAttrPairStr(n3, "" + t2[o2]);
          else if (!n3) if (o2 === this.options.textNodeName) {
            let e3 = this.options.tagValueProcessor(o2, "" + t2[o2]);
            s2 += this.replaceEntitiesValue(e3);
          } else s2 += this.buildTextValNode(t2[o2], o2, "", e2);
        } else if (Array.isArray(t2[o2])) {
          const i3 = t2[o2].length;
          let r3 = "", a2 = "";
          for (let l2 = 0; l2 < i3; l2++) {
            const i4 = t2[o2][l2];
            if (void 0 === i4) ;
            else if (null === i4) "?" === o2[0] ? s2 += this.indentate(e2) + "<" + o2 + "?" + this.tagEndChar : s2 += this.indentate(e2) + "<" + o2 + "/" + this.tagEndChar;
            else if ("object" == typeof i4) if (this.options.oneListGroup) {
              const t3 = this.j2x(i4, e2 + 1, n2.concat(o2));
              r3 += t3.val, this.options.attributesGroupName && i4.hasOwnProperty(this.options.attributesGroupName) && (a2 += t3.attrStr);
            } else r3 += this.processTextOrObjNode(i4, o2, e2, n2);
            else if (this.options.oneListGroup) {
              let t3 = this.options.tagValueProcessor(o2, i4);
              t3 = this.replaceEntitiesValue(t3), r3 += t3;
            } else r3 += this.buildTextValNode(i4, o2, "", e2);
          }
          this.options.oneListGroup && (r3 = this.buildObjectNode(r3, o2, a2, e2)), s2 += r3;
        } else if (this.options.attributesGroupName && o2 === this.options.attributesGroupName) {
          const e3 = Object.keys(t2[o2]), n3 = e3.length;
          for (let s3 = 0; s3 < n3; s3++) i2 += this.buildAttrPairStr(e3[s3], "" + t2[o2][e3[s3]]);
        } else s2 += this.processTextOrObjNode(t2[o2], o2, e2, n2);
        return { attrStr: i2, val: s2 };
      }, pt.prototype.buildAttrPairStr = function(t2, e2) {
        return e2 = this.options.attributeValueProcessor(t2, "" + e2), e2 = this.replaceEntitiesValue(e2), this.options.suppressBooleanAttributes && "true" === e2 ? " " + t2 : " " + t2 + '="' + e2 + '"';
      }, pt.prototype.buildObjectNode = function(t2, e2, n2, i2) {
        if ("" === t2) return "?" === e2[0] ? this.indentate(i2) + "<" + e2 + n2 + "?" + this.tagEndChar : this.indentate(i2) + "<" + e2 + n2 + this.closeTag(e2) + this.tagEndChar;
        {
          let s2 = "</" + e2 + this.tagEndChar, r2 = "";
          return "?" === e2[0] && (r2 = "?", s2 = ""), !n2 && "" !== n2 || -1 !== t2.indexOf("<") ? false !== this.options.commentPropName && e2 === this.options.commentPropName && 0 === r2.length ? this.indentate(i2) + `<!--${t2}-->` + this.newLine : this.indentate(i2) + "<" + e2 + n2 + r2 + this.tagEndChar + t2 + this.indentate(i2) + s2 : this.indentate(i2) + "<" + e2 + n2 + r2 + ">" + t2 + s2;
        }
      }, pt.prototype.closeTag = function(t2) {
        let e2 = "";
        return -1 !== this.options.unpairedTags.indexOf(t2) ? this.options.suppressUnpairedNode || (e2 = "/") : e2 = this.options.suppressEmptyNode ? "/" : `></${t2}`, e2;
      }, pt.prototype.buildTextValNode = function(t2, e2, n2, i2) {
        if (false !== this.options.cdataPropName && e2 === this.options.cdataPropName) return this.indentate(i2) + `<![CDATA[${t2}]]>` + this.newLine;
        if (false !== this.options.commentPropName && e2 === this.options.commentPropName) return this.indentate(i2) + `<!--${t2}-->` + this.newLine;
        if ("?" === e2[0]) return this.indentate(i2) + "<" + e2 + n2 + "?" + this.tagEndChar;
        {
          let s2 = this.options.tagValueProcessor(e2, t2);
          return s2 = this.replaceEntitiesValue(s2), "" === s2 ? this.indentate(i2) + "<" + e2 + n2 + this.closeTag(e2) + this.tagEndChar : this.indentate(i2) + "<" + e2 + n2 + ">" + s2 + "</" + e2 + this.tagEndChar;
        }
      }, pt.prototype.replaceEntitiesValue = function(t2) {
        if (t2 && t2.length > 0 && this.options.processEntities) for (let e2 = 0; e2 < this.options.entities.length; e2++) {
          const n2 = this.options.entities[e2];
          t2 = t2.replace(n2.regex, n2.val);
        }
        return t2;
      };
      const xt = { validate: a };
      module2.exports = e;
    })();
  }
});

// node_modules/esdk-obs-nodejs/lib/obsModel.js
var require_obsModel = __commonJS({
  "node_modules/esdk-obs-nodejs/lib/obsModel.js"(exports2, module2) {
    var owner = {
      "type": "object",
      "location": "xml",
      "sentAs": "Owner",
      "parameters": {
        "ID": {
          "sentAs": "ID"
        }
      }
    };
    var initiator = {
      "type": "object",
      "location": "xml",
      "sentAs": "Initiator",
      "parameters": {
        "ID": {
          "sentAs": "ID"
        }
      }
    };
    var commonPrefixes = {
      "type": "array",
      "location": "xml",
      "sentAs": "CommonPrefixes",
      "items": {
        "type": "object",
        "parameters": {
          "Prefix": {
            "decode": true,
            "sentAs": "Prefix"
          },
          "MTime": {
            "sentAs": "MTime"
          },
          "InodeNo": {
            "sentAs": "InodeNo"
          }
        }
      }
    };
    var grants = {
      "type": "array",
      "location": "xml",
      "wrapper": "AccessControlList",
      "sentAs": "Grant",
      "items": {
        "type": "object",
        "parameters": {
          "Grantee": {
            "type": "object",
            "sentAs": "Grantee",
            "parameters": {
              "Type": {
                "type": "ignore"
              },
              "ID": {
                "sentAs": "ID",
                "notAllowEmpty": true
              },
              "URI": {
                "sentAs": "Canned",
                "type": "adapter",
                "notAllowEmpty": true
              }
            }
          },
          "Permission": {
            "sentAs": "Permission"
          },
          "Delivered": {
            "sentAs": "Delivered"
          }
        }
      }
    };
    var grantsV2 = {
      "type": "array",
      "location": "xml",
      "wrapper": "AccessControlList",
      "sentAs": "Grant",
      "items": {
        "type": "object",
        "parameters": {
          "Grantee": {
            "data": {
              "xsiNamespace": "http://www.w3.org/2001/XMLSchema-instance",
              "xsiType": "Type"
            },
            "type": "object",
            "sentAs": "Grantee",
            "parameters": {
              "Type": {
                "type": "ignore"
              },
              "ID": {
                "sentAs": "ID",
                "notAllowEmpty": true
              },
              "Name": {
                "sentAs": "DisplayName",
                "notAllowEmpty": true
              },
              "URI": {
                "sentAs": "URI",
                "type": "adapter",
                "notAllowEmpty": true
              }
            }
          },
          "Permission": {
            "sentAs": "Permission"
          }
        }
      }
    };
    var loggingEnabled = {
      "type": "object",
      "location": "xml",
      "sentAs": "LoggingEnabled",
      "parameters": {
        "TargetBucket": {
          "sentAs": "TargetBucket"
        },
        "TargetPrefix": {
          "sentAs": "TargetPrefix"
        },
        "TargetGrants": {
          "type": "array",
          "wrapper": "TargetGrants",
          "sentAs": "Grant",
          "items": {
            "type": "object",
            "parameters": {
              "Grantee": {
                "type": "object",
                "sentAs": "Grantee",
                "parameters": {
                  "Type": {
                    "type": "ignore"
                  },
                  "ID": {
                    "sentAs": "ID"
                  },
                  "URI": {
                    "sentAs": "Canned",
                    "type": "adapter"
                  }
                }
              },
              "Permission": {
                "sentAs": "Permission"
              }
            }
          }
        }
      }
    };
    var rules = {
      "required": true,
      "type": "array",
      "location": "xml",
      "sentAs": "Rule",
      "items": {
        "type": "object",
        "parameters": {
          "ID": {
            "sentAs": "ID"
          },
          "Prefix": {
            "sentAs": "Prefix"
          },
          "Status": {
            "sentAs": "Status"
          },
          "Transitions": {
            "type": "array",
            "sentAs": "Transition",
            "items": {
              "type": "object",
              "parameters": {
                "StorageClass": {
                  "sentAs": "StorageClass",
                  "type": "adapter"
                },
                "Date": {
                  "sentAs": "Date"
                },
                "Days": {
                  "type": "number",
                  "sentAs": "Days"
                }
              }
            }
          },
          "Expiration": {
            "type": "object",
            "sentAs": "Expiration",
            "parameters": {
              "Date": {
                "sentAs": "Date"
              },
              "Days": {
                "type": "number",
                "sentAs": "Days"
              }
            }
          },
          "NoncurrentVersionTransitions": {
            "type": "array",
            "sentAs": "NoncurrentVersionTransition",
            "items": {
              "type": "object",
              "parameters": {
                "StorageClass": {
                  "sentAs": "StorageClass",
                  "type": "adapter"
                },
                "NoncurrentDays": {
                  "type": "number",
                  "sentAs": "NoncurrentDays"
                }
              }
            }
          },
          "NoncurrentVersionExpiration": {
            "type": "object",
            "sentAs": "NoncurrentVersionExpiration",
            "parameters": {
              "NoncurrentDays": {
                "type": "number",
                "sentAs": "NoncurrentDays"
              }
            }
          }
        }
      }
    };
    var redirectAllRequestsTo = {
      "type": "object",
      "location": "xml",
      "sentAs": "RedirectAllRequestsTo",
      "parameters": {
        "HostName": {
          "sentAs": "HostName"
        },
        "Protocol": {
          "sentAs": "Protocol"
        }
      }
    };
    var routingRules = {
      "type": "array",
      "wrapper": "RoutingRules",
      "location": "xml",
      "sentAs": "RoutingRule",
      "items": {
        "type": "object",
        "parameters": {
          "Condition": {
            "type": "object",
            "sentAs": "Condition",
            "parameters": {
              "HttpErrorCodeReturnedEquals": {
                "sentAs": "HttpErrorCodeReturnedEquals"
              },
              "KeyPrefixEquals": {
                "sentAs": "KeyPrefixEquals"
              }
            }
          },
          "Redirect": {
            "type": "object",
            "sentAs": "Redirect",
            "parameters": {
              "HostName": {
                "sentAs": "HostName"
              },
              "HttpRedirectCode": {
                "sentAs": "HttpRedirectCode"
              },
              "Protocol": {
                "sentAs": "Protocol"
              },
              "ReplaceKeyPrefixWith": {
                "sentAs": "ReplaceKeyPrefixWith"
              },
              "ReplaceKeyWith": {
                "sentAs": "ReplaceKeyWith"
              }
            }
          }
        }
      }
    };
    var indexDocument = {
      "type": "object",
      "location": "xml",
      "sentAs": "IndexDocument",
      "parameters": {
        "Suffix": {
          "sentAs": "Suffix"
        }
      }
    };
    var errorDocument = {
      "type": "object",
      "location": "xml",
      "sentAs": "ErrorDocument",
      "parameters": {
        "Key": {
          "sentAs": "Key"
        }
      }
    };
    var corsRule = {
      "required": true,
      "type": "array",
      "location": "xml",
      "sentAs": "CORSRule",
      "items": {
        "type": "object",
        "parameters": {
          "ID": {
            "sentAs": "ID"
          },
          "AllowedMethod": {
            "type": "array",
            "sentAs": "AllowedMethod",
            "items": {
              "type": "string"
            }
          },
          "AllowedOrigin": {
            "type": "array",
            "sentAs": "AllowedOrigin",
            "items": {
              "type": "string"
            }
          },
          "AllowedHeader": {
            "type": "array",
            "sentAs": "AllowedHeader",
            "items": {
              "type": "string"
            }
          },
          "MaxAgeSeconds": {
            "type": "number",
            "sentAs": "MaxAgeSeconds"
          },
          "ExposeHeader": {
            "type": "array",
            "sentAs": "ExposeHeader",
            "items": {
              "type": "string"
            }
          }
        }
      }
    };
    var functionGraphConfiguration = {
      "type": "array",
      "location": "xml",
      "sentAs": "FunctionGraphConfiguration",
      "items": {
        "type": "object",
        "location": "xml",
        "parameters": {
          "ID": {
            "sentAs": "Id"
          },
          "Filter": {
            "type": "object",
            "parameters": {
              "FilterRules": {
                "wrapper": "Object",
                "type": "array",
                "sentAs": "FilterRule",
                "items": {
                  "type": "object",
                  "parameters": {
                    "Name": {},
                    "Value": {}
                  }
                }
              }
            }
          },
          "FunctionGraph": {},
          "Event": {
            "type": "array",
            "items": {
              "type": "adapter"
            }
          }
        }
      }
    };
    var topicConfiguration = {
      "type": "array",
      "location": "xml",
      "sentAs": "TopicConfiguration",
      "items": {
        "type": "object",
        "location": "xml",
        "parameters": {
          "ID": {
            "sentAs": "Id"
          },
          "Filter": {
            "type": "object",
            "parameters": {
              "FilterRules": {
                "wrapper": "Object",
                "type": "array",
                "sentAs": "FilterRule",
                "items": {
                  "type": "object",
                  "parameters": {
                    "Name": {},
                    "Value": {}
                  }
                }
              }
            }
          },
          "Topic": {},
          "Event": {
            "type": "array",
            "items": {
              "type": "adapter"
            }
          }
        }
      }
    };
    var tagSet = {
      "required": true,
      "type": "array",
      "location": "xml",
      "wrapper": "TagSet",
      "sentAs": "Tag",
      "items": {
        "type": "object",
        "parameters": {
          "Key": {
            "sentAs": "Key"
          },
          "Value": {
            "sentAs": "Value"
          }
        }
      }
    };
    var replicationRules = {
      "required": true,
      "type": "array",
      "location": "xml",
      "sentAs": "Rule",
      "items": {
        "type": "object",
        "parameters": {
          "ID": {
            "sentAs": "ID"
          },
          "Prefix": {
            "sentAs": "Prefix"
          },
          "Status": {
            "sentAs": "Status"
          },
          "Destination": {
            "type": "object",
            "sentAs": "Destination",
            "parameters": {
              "Bucket": {
                "sentAs": "Bucket",
                "type": "adapter"
              },
              "StorageClass": {
                "sentAs": "StorageClass",
                "type": "adapter"
              }
            }
          }
        }
      }
    };
    var bucketEncryptionRule = {
      "type": "object",
      "location": "xml",
      "sentAs": "Rule",
      "parameters": {
        "ApplyServerSideEncryptionByDefault": {
          "type": "object",
          "sentAs": "ApplyServerSideEncryptionByDefault",
          "parameters": {
            "SSEAlgorithm": {
              "sentAs": "SSEAlgorithm"
            },
            "KMSMasterKeyID": {
              "sentAs": "KMSMasterKeyID"
            }
          }
        }
      }
    };
    var PublicAccessBlockBody = {
      "BlockPublicAcls": {
        "location": "xml",
        "sentAs": "BlockPublicAcls"
      },
      "IgnorePublicAcls": {
        "location": "xml",
        "sentAs": "IgnorePublicAcls"
      },
      "BlockPublicPolicy": {
        "location": "xml",
        "sentAs": "BlockPublicPolicy"
      },
      "RestrictPublicBuckets": {
        "location": "xml",
        "sentAs": "RestrictPublicBuckets"
      }
    };
    var CustomDomainCertificateConfig = {
      "type": "object",
      "location": "xml",
      "required": false,
      "sentAs": "CustomDomainConfiguration",
      "parameters": {
        "Name": {
          "type": "string",
          "required": true
        },
        "CertificateId": {
          "type": "string"
        },
        "Certificate": {
          "type": "string",
          "required": true
        },
        "CertificateChain": {
          "type": "string"
        },
        "PrivateKey": {
          "type": "string",
          "required": true
        }
      }
    };
    var operations = {
      "CreateBucket": {
        "httpMethod": "PUT",
        "data": {
          "xmlRoot": "CreateBucketConfiguration"
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "ACL": {
            "location": "header",
            "sentAs": "acl",
            "withPrefix": true,
            "type": "adapter"
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true,
            "type": "adapter"
          },
          "Location": {
            "location": "xml",
            "sentAs": "Location"
          },
          "GrantRead": {
            "location": "header",
            "sentAs": "grant-read",
            "withPrefix": true
          },
          "GrantWrite": {
            "location": "header",
            "sentAs": "grant-write",
            "withPrefix": true
          },
          "GrantReadAcp": {
            "location": "header",
            "sentAs": "grant-read-acp",
            "withPrefix": true
          },
          "GrantWriteAcp": {
            "location": "header",
            "sentAs": "grant-write-acp",
            "withPrefix": true
          },
          "GrantFullControl": {
            "location": "header",
            "sentAs": "grant-full-control",
            "withPrefix": true
          },
          "GrantReadDelivered": {
            "location": "header",
            "sentAs": "grant-read-delivered",
            "withPrefix": true
          },
          "GrantFullControlDelivered": {
            "location": "header",
            "sentAs": "grant-full-control-delivered",
            "withPrefix": true
          },
          "AzRedundancy": {
            "location": "header",
            "sentAs": "x-obs-az-redundancy"
          },
          "MultiEnterprise": {
            "location": "header",
            "sentAs": "epid",
            "withPrefix": true
          },
          "FileInterface": {
            "location": "header",
            "sentAs": "fs-file-interface",
            "withPrefix": true
          }
        }
      },
      "ListBuckets": {
        "httpMethod": "GET",
        "parameters": {
          "BucketType": {
            "location": "header",
            "sentAs": "bucket-type",
            "withPrefix": true
          },
          "Marker": {
            "location": "urlPath",
            "sentAs": "marker"
          },
          "MaxKeys": {
            "type": "number",
            "location": "urlPath",
            "sentAs": "max-keys"
          }
        }
      },
      "ListBucketsOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ListAllMyBucketsResult"
        },
        "parameters": {
          "Owner": {
            "type": "object",
            "location": "xml",
            "sentAs": "Owner",
            "parameters": {
              "ID": {
                "sentAs": "ID"
              },
              "Name": {
                "sentAs": "DisplayName"
              }
            }
          },
          "Marker": {
            "location": "xml",
            "sentAs": "Marker"
          },
          "IsTruncated": {
            "location": "xml",
            "sentAs": "IsTruncated"
          },
          "NextMarker": {
            "location": "xml",
            "sentAs": "NextMarker"
          },
          "MaxKeys": {
            "location": "xml",
            "sentAs": "MaxKeys"
          },
          "Buckets": {
            "type": "array",
            "location": "xml",
            "wrapper": "Buckets",
            "sentAs": "Bucket",
            "items": {
              "type": "object",
              "parameters": {
                "BucketName": {
                  "sentAs": "Name"
                },
                "CreationDate": {
                  "sentAs": "CreationDate"
                },
                "Location": {
                  "sentAs": "Location"
                },
                "BucketType": {
                  "sentAs": "BucketType"
                }
              }
            }
          }
        }
      },
      "HeadBucket": {
        "httpMethod": "HEAD",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "HeadApiVersion": {
        "httpMethod": "HEAD",
        "urlPath": "apiversion",
        "parameters": {
          "Bucket": {
            "location": "uri"
          }
        }
      },
      "HeadApiVersionOutput": {
        "parameters": {
          "ApiVersion": {
            "location": "header",
            "sentAs": "x-obs-api"
          }
        }
      },
      "GetBucketMetadata": {
        "httpMethod": "HEAD",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Origin": {
            "location": "header",
            "sentAs": "Origin"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          },
          "RequestHeader": {
            "location": "header",
            "sentAs": "Access-Control-Request-Headers"
          }
        }
      },
      "GetBucketMetadataOutput": {
        "parameters": {
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true
          },
          "StorageClassObs": {
            "location": "header",
            "sentAs": "x-obs-storage-class"
          },
          "StorageClassV2": {
            "location": "header",
            "sentAs": "x-default-storage-class"
          },
          "ObsVersion": {
            "location": "header",
            "sentAs": "version",
            "withPrefix": true
          },
          "ObsVersionObs": {
            "location": "header",
            "sentAs": "x-obs-version"
          },
          "ObsVersionV2": {
            "location": "header",
            "sentAs": "x-amz-version"
          },
          "FsInterface": {
            "location": "header",
            "sentAs": "fs-file-interface",
            "withPrefix": true
          },
          "FsInterfaceObs": {
            "location": "header",
            "sentAs": "x-obs-fs-file-interface"
          },
          "FsInterfaceV2": {
            "location": "header",
            "sentAs": "x-amz-fs-file-interface"
          },
          "Location": {
            "location": "header",
            "sentAs": "bucket-location",
            "withPrefix": true
          },
          "LocationObs": {
            "location": "header",
            "sentAs": "x-obs-bucket-location"
          },
          "LocationV2": {
            "location": "header",
            "sentAs": "x-amz-bucket-region"
          },
          "AzRedundancy": {
            "location": "header",
            "sentAs": "x-obs-az-redundancy"
          },
          "AllowOrigin": {
            "location": "header",
            "sentAs": "access-control-allow-origin"
          },
          "MaxAgeSeconds": {
            "location": "header",
            "sentAs": "access-control-max-age"
          },
          "ExposeHeader": {
            "location": "header",
            "sentAs": "access-control-expose-headers"
          },
          "AllowMethod": {
            "location": "header",
            "sentAs": "access-control-allow-methods"
          },
          "AllowHeader": {
            "location": "header",
            "sentAs": "access-control-allow-headers"
          },
          "MultiEnterprise": {
            "location": "header",
            "sentAs": "epid",
            "withPrefix": true
          },
          "MultiEnterpriseObs": {
            "location": "header",
            "sentAs": "x-obs-epid"
          },
          "MultiEnterpriseV2": {
            "location": "header",
            "sentAs": "x-amz-epid"
          },
          "ErrorCode": {
            "location": "header",
            "sentAs": "x-obs-error-code"
          },
          "ErrorMessage": {
            "location": "header",
            "sentAs": "x-obs-error-message"
          }
        }
      },
      "DeleteBucket": {
        "httpMethod": "DELETE",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "ListObjects": {
        "httpMethod": "GET",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Prefix": {
            "location": "urlPath",
            "sentAs": "prefix"
          },
          "Marker": {
            "location": "urlPath",
            "sentAs": "marker"
          },
          "MaxKeys": {
            "type": "number",
            "location": "urlPath",
            "sentAs": "max-keys"
          },
          "Delimiter": {
            "location": "urlPath",
            "sentAs": "delimiter"
          },
          "AccessKeyId": {
            "location": "urlPath",
            "sentAs": "AccessKeyId"
          },
          "Signature": {
            "location": "urlPath",
            "sentAs": "Signature"
          },
          "Policy": {
            "location": "urlPath",
            "sentAs": "Policy"
          },
          "SecurityToken": {
            "location": "urlPath",
            "sentAs": "x-obs-security-token"
          },
          "FsClient": {
            "location": "header",
            "sentAs": "x-hws-fs-client"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          },
          "EncodingType": {
            "location": "urlPath",
            "sentAs": "encoding-type"
          }
        }
      },
      "ListObjectsOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ListBucketResult"
        },
        "parameters": {
          "Location": {
            "location": "header",
            "sentAs": "bucket-location",
            "withPrefix": true
          },
          "LocationObs": {
            "location": "header",
            "sentAs": "x-obs-bucket-location"
          },
          "LocationV2": {
            "location": "header",
            "sentAs": "x-amz-bucket-region"
          },
          "Bucket": {
            "location": "xml",
            "sentAs": "Name"
          },
          "Delimiter": {
            "decode": true,
            "location": "xml",
            "sentAs": "Delimiter"
          },
          "IsTruncated": {
            "location": "xml",
            "sentAs": "IsTruncated"
          },
          "Prefix": {
            "decode": true,
            "location": "xml",
            "sentAs": "Prefix"
          },
          "Marker": {
            "decode": true,
            "location": "xml",
            "sentAs": "Marker"
          },
          "NextMarker": {
            "decode": true,
            "location": "xml",
            "sentAs": "NextMarker"
          },
          "MaxKeys": {
            "location": "xml",
            "sentAs": "MaxKeys"
          },
          "EncodingType": {
            "location": "xml",
            "sentAs": "EncodingType"
          },
          "Contents": {
            "type": "array",
            "location": "xml",
            "sentAs": "Contents",
            "items": {
              "type": "object",
              "parameters": {
                "Key": {
                  "decode": true,
                  "sentAs": "Key"
                },
                "LastModified": {
                  "sentAs": "LastModified"
                },
                "ETag": {
                  "sentAs": "ETag"
                },
                "Size": {
                  "sentAs": "Size"
                },
                "Type": {
                  "sentAs": "Type"
                },
                "StorageClass": {
                  "sentAs": "StorageClass"
                },
                "Owner": owner
              }
            }
          },
          "CommonPrefixes": commonPrefixes
        }
      },
      "ListVersions": {
        "httpMethod": "GET",
        "urlPath": "versions",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Prefix": {
            "location": "urlPath",
            "sentAs": "prefix"
          },
          "KeyMarker": {
            "location": "urlPath",
            "sentAs": "key-marker"
          },
          "MaxKeys": {
            "type": "number",
            "location": "urlPath",
            "sentAs": "max-keys"
          },
          "Delimiter": {
            "location": "urlPath",
            "sentAs": "delimiter"
          },
          "VersionIdMarker": {
            "location": "urlPath",
            "sentAs": "version-id-marker"
          },
          "EncodingType": {
            "location": "urlPath",
            "sentAs": "encoding-type"
          }
        }
      },
      "ListVersionsOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ListVersionsResult"
        },
        "parameters": {
          "Location": {
            "location": "header",
            "sentAs": "bucket-location",
            "withPrefix": true
          },
          "LocationObs": {
            "location": "header",
            "sentAs": "x-obs-bucket-location"
          },
          "LocationV2": {
            "location": "header",
            "sentAs": "x-amz-bucket-region"
          },
          "Bucket": {
            "location": "xml",
            "sentAs": "Name"
          },
          "Prefix": {
            "decode": true,
            "location": "xml",
            "sentAs": "Prefix"
          },
          "Delimiter": {
            "decode": true,
            "location": "xml",
            "sentAs": "Delimiter"
          },
          "KeyMarker": {
            "decode": true,
            "location": "xml",
            "sentAs": "KeyMarker"
          },
          "VersionIdMarker": {
            "location": "xml",
            "sentAs": "VersionIdMarker"
          },
          "NextKeyMarker": {
            "decode": true,
            "location": "xml",
            "sentAs": "NextKeyMarker"
          },
          "NextVersionIdMarker": {
            "location": "xml",
            "sentAs": "NextVersionIdMarker"
          },
          "MaxKeys": {
            "location": "xml",
            "sentAs": "MaxKeys"
          },
          "IsTruncated": {
            "location": "xml",
            "sentAs": "IsTruncated"
          },
          "Versions": {
            "type": "array",
            "location": "xml",
            "sentAs": "Version",
            "items": {
              "type": "object",
              "parameters": {
                "Key": {
                  "decode": true,
                  "sentAs": "Key"
                },
                "VersionId": {
                  "sentAs": "VersionId"
                },
                "IsLatest": {
                  "sentAs": "IsLatest"
                },
                "LastModified": {
                  "sentAs": "LastModified"
                },
                "ETag": {
                  "sentAs": "ETag"
                },
                "Size": {
                  "sentAs": "Size"
                },
                "Type": {
                  "sentAs": "Type"
                },
                "Owner": owner,
                "StorageClass": {
                  "sentAs": "StorageClass"
                }
              }
            }
          },
          "DeleteMarkers": {
            "type": "array",
            "location": "xml",
            "sentAs": "DeleteMarker",
            "items": {
              "type": "object",
              "parameters": {
                "Key": {
                  "decode": true,
                  "sentAs": "Key"
                },
                "VersionId": {
                  "sentAs": "VersionId"
                },
                "IsLatest": {
                  "sentAs": "IsLatest"
                },
                "LastModified": {
                  "sentAs": "LastModified"
                },
                "Owner": owner
              }
            }
          },
          "EncodingType": {
            "location": "xml",
            "sentAs": "EncodingType"
          },
          "CommonPrefixes": commonPrefixes
        }
      },
      "GetBucketLocation": {
        "httpMethod": "GET",
        "urlPath": "location",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketLocationOutput": {
        "data": {
          "type": "xml"
        },
        "parameters": {
          "Location": {
            "location": "xml",
            "sentAs": "Location"
          }
        }
      },
      "GetBucketStorageInfo": {
        "httpMethod": "GET",
        "urlPath": "storageinfo",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketStorageInfoOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "GetBucketStorageInfoResult"
        },
        "parameters": {
          "Size": {
            "location": "xml",
            "sentAs": "Size"
          },
          "ObjectNumber": {
            "location": "xml",
            "sentAs": "ObjectNumber"
          }
        }
      },
      "SetBucketQuota": {
        "httpMethod": "PUT",
        "urlPath": "quota",
        "data": {
          "xmlRoot": "Quota"
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "StorageQuota": {
            "required": true,
            "location": "xml",
            "sentAs": "StorageQuota"
          }
        }
      },
      "GetBucketQuota": {
        "httpMethod": "GET",
        "urlPath": "quota",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketQuotaOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "Quota"
        },
        "parameters": {
          "StorageQuota": {
            "location": "xml",
            "sentAs": "StorageQuota"
          }
        }
      },
      "SetBucketAcl": {
        "httpMethod": "PUT",
        "urlPath": "acl",
        "data": {
          "xmlRoot": "AccessControlPolicy"
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "ACL": {
            "location": "header",
            "sentAs": "acl",
            "withPrefix": true,
            "type": "adapter"
          },
          "Owner": owner,
          "Grants": grants
        }
      },
      "GetBucketAcl": {
        "httpMethod": "GET",
        "urlPath": "acl",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketAclOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "AccessControlPolicy"
        },
        "parameters": {
          "Owner": owner,
          "Grants": grants,
          "GrantsV2": grantsV2
        }
      },
      "SetBucketLoggingConfiguration": {
        "httpMethod": "PUT",
        "urlPath": "logging",
        "data": {
          "xmlRoot": "BucketLoggingStatus",
          "xmlAllowEmpty": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Agency": {
            "location": "xml",
            "sentAs": "Agency"
          },
          "LoggingEnabled": loggingEnabled
        }
      },
      "GetBucketLoggingConfiguration": {
        "httpMethod": "GET",
        "urlPath": "logging",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketLoggingConfigurationOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "BucketLoggingStatus"
        },
        "parameters": {
          "Agency": {
            "location": "xml",
            "sentAs": "Agency"
          },
          "LoggingEnabled": loggingEnabled
        }
      },
      "SetBucketPolicy": {
        "httpMethod": "PUT",
        "urlPath": "policy",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Policy": {
            "required": true,
            "location": "body"
          }
        }
      },
      "GetBucketPolicy": {
        "httpMethod": "GET",
        "urlPath": "policy",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketPolicyOutput": {
        "data": {
          "type": "body"
        },
        "parameters": {
          "Policy": {
            "location": "body"
          }
        }
      },
      "DeleteBucketPolicy": {
        "httpMethod": "DELETE",
        "urlPath": "policy",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "SetBucketLifecycleConfiguration": {
        "httpMethod": "PUT",
        "urlPath": "lifecycle",
        "data": {
          "xmlRoot": "LifecycleConfiguration",
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Rules": rules
        }
      },
      "GetBucketLifecycleConfiguration": {
        "httpMethod": "GET",
        "urlPath": "lifecycle",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketLifecycleConfigurationOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "LifecycleConfiguration"
        },
        "parameters": {
          "Rules": rules
        }
      },
      "DeleteBucketLifecycleConfiguration": {
        "httpMethod": "DELETE",
        "urlPath": "lifecycle",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "SetBucketWebsiteConfiguration": {
        "httpMethod": "PUT",
        "urlPath": "website",
        "data": {
          "xmlRoot": "WebsiteConfiguration"
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RedirectAllRequestsTo": redirectAllRequestsTo,
          "IndexDocument": indexDocument,
          "ErrorDocument": errorDocument,
          "RoutingRules": routingRules
        }
      },
      "GetBucketWebsiteConfiguration": {
        "httpMethod": "GET",
        "urlPath": "website",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketWebsiteConfigurationOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "WebsiteConfiguration"
        },
        "parameters": {
          "RedirectAllRequestsTo": redirectAllRequestsTo,
          "IndexDocument": indexDocument,
          "ErrorDocument": errorDocument,
          "RoutingRules": routingRules
        }
      },
      "DeleteBucketWebsiteConfiguration": {
        "httpMethod": "DELETE",
        "urlPath": "website",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "SetBucketVersioningConfiguration": {
        "httpMethod": "PUT",
        "urlPath": "versioning",
        "data": {
          "xmlRoot": "VersioningConfiguration"
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "VersionStatus": {
            "required": true,
            "location": "xml",
            "sentAs": "Status"
          }
        }
      },
      "GetBucketVersioningConfiguration": {
        "httpMethod": "GET",
        "urlPath": "versioning",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketVersioningConfigurationOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "VersioningConfiguration"
        },
        "parameters": {
          "VersionStatus": {
            "location": "xml",
            "sentAs": "Status"
          }
        }
      },
      "SetBucketCors": {
        "httpMethod": "PUT",
        "urlPath": "cors",
        "data": {
          "xmlRoot": "CORSConfiguration",
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "CorsRules": corsRule
        }
      },
      "GetBucketCors": {
        "httpMethod": "GET",
        "urlPath": "cors",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketCorsOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "CORSConfiguration"
        },
        "parameters": {
          "CorsRules": corsRule
        }
      },
      "DeleteBucketCors": {
        "httpMethod": "DELETE",
        "urlPath": "cors",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "SetBucketNotification": {
        "httpMethod": "PUT",
        "urlPath": "notification",
        "data": {
          "xmlRoot": "NotificationConfiguration",
          "xmlAllowEmpty": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "TopicConfigurations": topicConfiguration,
          "FunctionGraphConfigurations": functionGraphConfiguration
        }
      },
      "GetBucketNotification": {
        "httpMethod": "GET",
        "urlPath": "notification",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketNotificationOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "NotificationConfiguration"
        },
        "parameters": {
          "TopicConfigurations": topicConfiguration,
          "FunctionGraphConfigurations": functionGraphConfiguration
        }
      },
      "OptionsBucket": {
        "httpMethod": "OPTIONS",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Origin": {
            "required": true,
            "location": "header",
            "sentAs": "Origin"
          },
          "AccessControlRequestMethods": {
            "required": true,
            "type": "array",
            "location": "header",
            "sentAs": "Access-Control-Request-Method",
            "items": {
              "type": "string"
            }
          },
          "AccessControlRequestHeaders": {
            "type": "array",
            "location": "header",
            "sentAs": "Access-Control-Request-Headers",
            "items": {
              "type": "string"
            }
          }
        }
      },
      "OptionsBucketOutput": {
        "parameters": {
          "AllowOrigin": {
            "location": "header",
            "sentAs": "access-control-allow-origin"
          },
          "AllowHeader": {
            "location": "header",
            "sentAs": "access-control-allow-headers"
          },
          "AllowMethod": {
            "location": "header",
            "sentAs": "access-control-allow-methods"
          },
          "ExposeHeader": {
            "location": "header",
            "sentAs": "access-control-expose-headers"
          },
          "MaxAgeSeconds": {
            "location": "header",
            "sentAs": "access-control-max-age"
          }
        }
      },
      "SetBucketTagging": {
        "httpMethod": "PUT",
        "urlPath": "tagging",
        "data": {
          "xmlRoot": "Tagging",
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Tags": tagSet
        }
      },
      "GetBucketTagging": {
        "httpMethod": "GET",
        "urlPath": "tagging",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketTaggingOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "Tagging"
        },
        "parameters": {
          "Tags": tagSet
        }
      },
      "DeleteBucketTagging": {
        "httpMethod": "DELETE",
        "urlPath": "tagging",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "SetBucketStoragePolicy": {
        "httpMethod": "PUT",
        "urlPath": "storageClass",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "StorageClass": {
            "required": true,
            "location": "xml",
            "type": "adapter",
            "sentAs": "StorageClass"
          }
        }
      },
      "GetBucketStoragePolicy": {
        "httpMethod": "GET",
        "urlPath": "storageClass",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketStoragePolicyOutput": {
        "data": {
          "type": "xml"
        },
        "parameters": {
          "StorageClass": {
            "location": "xml",
            "type": "string",
            "sentAs": "StorageClass"
          }
        }
      },
      "SetBucketReplication": {
        "httpMethod": "PUT",
        "urlPath": "replication",
        "data": {
          "xmlRoot": "ReplicationConfiguration",
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Agency": {
            "location": "xml",
            "sentAs": "Agency"
          },
          "Rules": replicationRules
        }
      },
      "GetBucketReplication": {
        "httpMethod": "GET",
        "urlPath": "replication",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketReplicationOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ReplicationConfiguration"
        },
        "parameters": {
          "Agency": {
            "location": "xml",
            "sentAs": "Agency"
          },
          "Rules": replicationRules
        }
      },
      "DeleteBucketReplication": {
        "httpMethod": "DELETE",
        "urlPath": "replication",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketRequesterPayment": {
        "httpMethod": "GET",
        "urlPath": "requestPayment",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketRequesterPaymentOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "RequestPaymentConfiguration"
        },
        "parameters": {
          "Payer": {
            "location": "xml",
            "sentAs": "Payer"
          }
        }
      },
      "SetBucketRequesterPayment": {
        "httpMethod": "PUT",
        "urlPath": "requestPayment",
        "data": {
          "xmlRoot": "RequestPaymentConfiguration"
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Payer": {
            "location": "xml",
            "sentAs": "Payer"
          }
        }
      },
      "SetBucketRequesterPaymentOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "RequestPaymentConfiguration"
        },
        "parameters": {
          "Payer": {
            "location": "xml",
            "sentAs": "Payer"
          }
        }
      },
      "PutObject": {
        "httpMethod": "PUT",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "ContentMD5": {
            "location": "header",
            "sentAs": "Content-MD5"
          },
          "ContentSHA256": {
            "location": "header",
            "sentAs": "content-sha256",
            "withPrefix": true
          },
          "ContentType": {
            "location": "header",
            "sentAs": "Content-Type"
          },
          "Offset": {
            "type": "plain"
          },
          "ProgressCallback": {
            "type": "plain"
          },
          "ContentLength": {
            "location": "header",
            "sentAs": "Content-Length",
            "type": "plain"
          },
          "ACL": {
            "location": "header",
            "sentAs": "acl",
            "withPrefix": true,
            "type": "adapter"
          },
          "GrantRead": {
            "location": "header",
            "sentAs": "grant-read",
            "withPrefix": true
          },
          "GrantReadAcp": {
            "location": "header",
            "sentAs": "grant-read-acp",
            "withPrefix": true
          },
          "GrantWriteAcp": {
            "location": "header",
            "sentAs": "grant-write-acp",
            "withPrefix": true
          },
          "GrantFullControl": {
            "location": "header",
            "sentAs": "grant-full-control",
            "withPrefix": true
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true,
            "type": "adapter"
          },
          "Metadata": {
            "type": "object",
            "location": "header",
            "sentAs": "meta-",
            "withPrefix": true
          },
          "CacheControl": {
            "location": "header",
            "sentAs": "Cache-Control"
          },
          "ContentDisposition": {
            "location": "header",
            "sentAs": "Content-Disposition",
            "encodingSafe": ' ;/?:@&=+$,"'
          },
          "ContentLanguage": {
            "location": "header",
            "sentAs": "Content-Language"
          },
          "ContentEncoding": {
            "location": "header",
            "sentAs": "Content-Encoding"
          },
          "WebsiteRedirectLocation": {
            "location": "header",
            "sentAs": "website-redirect-location",
            "withPrefix": true
          },
          "Tags": {
            "location": "header",
            "sentAs": "tagging",
            "withPrefix": true
          },
          "Expires": {
            "location": "header",
            "sentAs": "expires",
            "type": "number",
            "withPrefix": true
          },
          "SuccessActionRedirect": {
            "location": "header",
            "sentAs": "success-action-redirect"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true,
            "type": "adapter"
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKey": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key",
            "type": "password",
            "withPrefix": true
          },
          "Body": {
            "location": "body"
          },
          "SourceFile": {
            "type": "srcFile"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "PutObjectOutput": {
        "parameters": {
          "ETag": {
            "location": "header",
            "sentAs": "etag"
          },
          "VersionId": {
            "location": "header",
            "sentAs": "version-id",
            "withPrefix": true
          },
          "VersionIdObs": {
            "location": "header",
            "sentAs": "x-obs-version-id"
          },
          "VersionIdV2": {
            "location": "header",
            "sentAs": "x-amz-version-id"
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true
          },
          "StorageClassObs": {
            "location": "header",
            "sentAs": "x-obs-storage-class"
          },
          "StorageClassV2": {
            "location": "header",
            "sentAs": "x-amz-storage-class"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true
          },
          "SseKmsObs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption"
          },
          "SseKmsV2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption"
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseKmsKeyObs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption-kms-key-id"
          },
          "SseKmsKeyV2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption-kms-key-id"
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCObs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption-customer-algorithm"
          },
          "SseCV2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption-customer-algorithm"
          },
          "SseCKeyMd5": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key-MD5",
            "withPrefix": true
          },
          "SseCKeyMd5Obs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption-customer-key-MD5"
          },
          "SseCKeyMd5V2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption-customer-key-MD5"
          }
        }
      },
      "RenameObject": {
        "httpMethod": "POST",
        "urlPath": "rename",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "Name": {
            "required": true,
            "location": "urlPath",
            "sentAs": "name"
          }
        }
      },
      "ModifyObject": {
        "httpMethod": "PUT",
        "urlPath": "modify",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "Position": {
            "location": "urlPath",
            "sentAs": "position",
            "type": "number"
          },
          "ContentMD5": {
            "location": "header",
            "sentAs": "Content-MD5"
          },
          "ContentType": {
            "location": "header",
            "sentAs": "Content-Type"
          },
          "Offset": {
            "type": "plain"
          },
          "ProgressCallback": {
            "type": "plain"
          },
          "ContentLength": {
            "location": "header",
            "sentAs": "Content-Length",
            "type": "plain"
          },
          "ACL": {
            "location": "header",
            "sentAs": "acl",
            "withPrefix": true,
            "type": "adapter"
          },
          "GrantRead": {
            "location": "header",
            "sentAs": "grant-read",
            "withPrefix": true
          },
          "GrantReadAcp": {
            "location": "header",
            "sentAs": "grant-read-acp",
            "withPrefix": true
          },
          "GrantWriteAcp": {
            "location": "header",
            "sentAs": "grant-write-acp",
            "withPrefix": true
          },
          "GrantFullControl": {
            "location": "header",
            "sentAs": "grant-full-control",
            "withPrefix": true
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true,
            "type": "adapter"
          },
          "Metadata": {
            "type": "object",
            "location": "header",
            "sentAs": "meta-",
            "withPrefix": true
          },
          "WebsiteRedirectLocation": {
            "location": "header",
            "sentAs": "website-redirect-location",
            "withPrefix": true
          },
          "Expires": {
            "location": "header",
            "sentAs": "expires",
            "type": "number",
            "withPrefix": true
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true,
            "type": "adapter"
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKey": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key",
            "type": "password",
            "withPrefix": true
          },
          "Body": {
            "location": "body"
          },
          "SourceFile": {
            "type": "srcFile"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "ModifyObjectOutput": {
        "parameters": {
          "ETag": {
            "location": "header",
            "sentAs": "etag"
          },
          "VersionId": {
            "location": "header",
            "sentAs": "version-id",
            "withPrefix": true
          },
          "VersionIdObs": {
            "location": "header",
            "sentAs": "x-obs-version-id"
          },
          "VersionIdV2": {
            "location": "header",
            "sentAs": "x-amz-version-id"
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true
          },
          "StorageClassObs": {
            "location": "header",
            "sentAs": "x-obs-storage-class"
          },
          "StorageClassV2": {
            "location": "header",
            "sentAs": "x-amz-storage-class"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true
          },
          "SseKmsObs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption"
          },
          "SseKmsV2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption"
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseKmsKeyObs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption-kms-key-id"
          },
          "SseKmsKeyV2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption-kms-key-id"
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCObs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption-customer-algorithm"
          },
          "SseCV2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption-customer-algorithm"
          },
          "SseCKeyMd5": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key-MD5",
            "withPrefix": true
          },
          "SseCKeyMd5Obs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption-customer-key-MD5"
          },
          "SseCKeyMd5V2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption-customer-key-MD5"
          }
        }
      },
      "AppendObject": {
        "httpMethod": "POST",
        "urlPath": "append",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "Position": {
            "location": "urlPath",
            "sentAs": "position",
            "type": "number"
          },
          "ContentMD5": {
            "location": "header",
            "sentAs": "Content-MD5"
          },
          "ContentType": {
            "location": "header",
            "sentAs": "Content-Type"
          },
          "Offset": {
            "type": "plain"
          },
          "ProgressCallback": {
            "type": "plain"
          },
          "ContentLength": {
            "location": "header",
            "sentAs": "Content-Length",
            "type": "plain"
          },
          "ACL": {
            "location": "header",
            "sentAs": "acl",
            "withPrefix": true,
            "type": "adapter"
          },
          "GrantRead": {
            "location": "header",
            "sentAs": "grant-read",
            "withPrefix": true
          },
          "GrantReadAcp": {
            "location": "header",
            "sentAs": "grant-read-acp",
            "withPrefix": true
          },
          "GrantWriteAcp": {
            "location": "header",
            "sentAs": "grant-write-acp",
            "withPrefix": true
          },
          "GrantFullControl": {
            "location": "header",
            "sentAs": "grant-full-control",
            "withPrefix": true
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true,
            "type": "adapter"
          },
          "Metadata": {
            "type": "object",
            "location": "header",
            "sentAs": "meta-",
            "withPrefix": true
          },
          "WebsiteRedirectLocation": {
            "location": "header",
            "sentAs": "website-redirect-location",
            "withPrefix": true
          },
          "Tags": {
            "location": "header",
            "sentAs": "tagging",
            "withPrefix": true
          },
          "Expires": {
            "location": "header",
            "sentAs": "expires",
            "type": "number",
            "withPrefix": true
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true,
            "type": "adapter"
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKey": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key",
            "type": "password",
            "withPrefix": true
          },
          "Body": {
            "location": "body"
          },
          "SourceFile": {
            "type": "srcFile"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "AppendObjectOutput": {
        "parameters": {
          "ETag": {
            "location": "header",
            "sentAs": "etag"
          },
          "NextPosition": {
            "location": "header",
            "sentAs": "next-append-position",
            "withPrefix": true
          },
          "NextPositionObs": {
            "location": "header",
            "sentAs": "x-obs-next-append-position"
          },
          "NextPositionV2": {
            "location": "header",
            "sentAs": "x-amz-next-append-position"
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true
          },
          "StorageClassObs": {
            "location": "header",
            "sentAs": "x-obs-storage-class",
            "type": "adapter"
          },
          "StorageClassV2": {
            "location": "header",
            "sentAs": "x-amz-storage-class",
            "type": "adapter"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true
          },
          "SseKmsObs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption",
            "type": "adapter"
          },
          "SseKmsV2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption",
            "type": "adapter"
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseKmsKeyObs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption-kms-key-id"
          },
          "SseKmsKeyV2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption-kms-key-id"
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCObs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption-customer-algorithm"
          },
          "SseCV2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption-customer-algorithm"
          },
          "SseCKeyMd5": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key-MD5",
            "withPrefix": true
          },
          "SseCKeyMd5Obs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption-customer-key-MD5"
          },
          "SseCKeyMd5V2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption-customer-key-MD5"
          }
        }
      },
      "GetObject": {
        "httpMethod": "GET",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "AccessKeyId": {
            "location": "urlPath"
          },
          "Signature": {
            "location": "urlPath"
          },
          "Policy": {
            "location": "urlPath"
          },
          "SecurityToken": {
            "location": "urlPath",
            "sentAs": "x-obs-security-token"
          },
          "ResponseCacheControl": {
            "location": "urlPath",
            "sentAs": "response-cache-control"
          },
          "ResponseContentDisposition": {
            "location": "urlPath",
            "sentAs": "response-content-disposition"
          },
          "ResponseContentEncoding": {
            "location": "urlPath",
            "sentAs": "response-content-encoding"
          },
          "ResponseContentLanguage": {
            "location": "urlPath",
            "sentAs": "response-content-language"
          },
          "ResponseContentType": {
            "location": "urlPath",
            "sentAs": "response-content-type"
          },
          "ResponseExpires": {
            "location": "urlPath",
            "sentAs": "response-expires"
          },
          "VersionId": {
            "location": "urlPath",
            "sentAs": "versionId"
          },
          "ImageProcess": {
            "location": "urlPath",
            "sentAs": "x-image-process"
          },
          "IfMatch": {
            "location": "header",
            "sentAs": "If-Match"
          },
          "IfModifiedSince": {
            "location": "header",
            "sentAs": "If-Modified-Since"
          },
          "IfNoneMatch": {
            "location": "header",
            "sentAs": "If-None-Match"
          },
          "IfUnmodifiedSince": {
            "location": "header",
            "sentAs": "If-Unmodified-Since"
          },
          "Range": {
            "location": "header",
            "sentAs": "Range"
          },
          "Origin": {
            "location": "header",
            "sentAs": "Origin"
          },
          "RequestHeader": {
            "location": "header",
            "sentAs": "Access-Control-Request-Headers"
          },
          "SaveAsFile": {
            "type": "dstFile"
          },
          "SaveAsStream": {
            "type": "plain"
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKey": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key",
            "type": "password",
            "withPrefix": true
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          },
          "ProgressCallback": {
            "type": "plain"
          }
        }
      },
      "GetObjectOutput": {
        "data": {
          "type": "body"
        },
        "parameters": {
          "Content": {
            "location": "body"
          },
          "Expiration": {
            "location": "header",
            "sentAs": "expiration",
            "withPrefix": true
          },
          "ExpirationObs": {
            "location": "header",
            "sentAs": "x-obs-expiration"
          },
          "ExpirationV2": {
            "location": "header",
            "sentAs": "x-amz-expiration"
          },
          "ETag": {
            "location": "header",
            "sentAs": "etag"
          },
          "CacheControl": {
            "location": "header",
            "sentAs": "Cache-Control"
          },
          "ContentDisposition": {
            "location": "header",
            "sentAs": "Content-Disposition"
          },
          "ContentEncoding": {
            "location": "header",
            "sentAs": "Content-Encoding"
          },
          "ContentLanguage": {
            "location": "header",
            "sentAs": "Content-Language"
          },
          "ContentType": {
            "location": "header",
            "sentAs": "Content-Type"
          },
          "Expires": {
            "location": "header",
            "sentAs": "Expires"
          },
          "VersionId": {
            "location": "header",
            "sentAs": "version-id",
            "withPrefix": true
          },
          "VersionIdObs": {
            "location": "header",
            "sentAs": "x-obs-version-id"
          },
          "VersionIdV2": {
            "location": "header",
            "sentAs": "x-amz-version-id"
          },
          "ContentLength": {
            "location": "header",
            "sentAs": "Content-Length"
          },
          "DeleteMarker": {
            "location": "header",
            "sentAs": "delete-marker",
            "withPrefix": true
          },
          "DeleteMarkerObs": {
            "location": "header",
            "sentAs": "x-obs-delete-marker"
          },
          "DeleteMarkerV2": {
            "location": "header",
            "sentAs": "x-amz-delete-marker"
          },
          "LastModified": {
            "location": "header",
            "sentAs": "Last-Modified"
          },
          "WebsiteRedirectLocation": {
            "location": "header",
            "sentAs": "website-redirect-location",
            "withPrefix": true
          },
          "WebsiteRedirectLocationObs": {
            "location": "header",
            "sentAs": "x-obs-website-redirect-location"
          },
          "WebsiteRedirectLocationV2": {
            "location": "header",
            "sentAs": "x-amz-website-redirect-location"
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true
          },
          "StorageClassObs": {
            "location": "header",
            "sentAs": "x-obs-storage-class"
          },
          "StorageClassV2": {
            "location": "header",
            "sentAs": "x-amz-storage-class"
          },
          "Restore": {
            "location": "header",
            "sentAs": "restore",
            "withPrefix": true
          },
          "RestoreObs": {
            "location": "header",
            "sentAs": "x-obs-restore"
          },
          "RestoreV2": {
            "location": "header",
            "sentAs": "x-amz-restore"
          },
          "AllowOrigin": {
            "location": "header",
            "sentAs": "access-control-allow-origin"
          },
          "MaxAgeSeconds": {
            "location": "header",
            "sentAs": "access-control-max-age"
          },
          "ExposeHeader": {
            "location": "header",
            "sentAs": "access-control-expose-headers"
          },
          "AllowMethod": {
            "location": "header",
            "sentAs": "access-control-allow-methods"
          },
          "AllowHeader": {
            "location": "header",
            "sentAs": "access-control-allow-headers"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true
          },
          "SseKmsObs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption",
            "type": "adapter"
          },
          "SseKmsV2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption",
            "type": "adapter"
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseKmsKeyObs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption-kms-key-id"
          },
          "SseKmsKeyV2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption-kms-key-id"
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCObs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption-customer-algorithm"
          },
          "SseCV2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption-customer-algorithm"
          },
          "SseCKeyMd5": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key-MD5",
            "withPrefix": true
          },
          "SseCKeyMd5Obs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption-customer-key-MD5"
          },
          "SseCKeyMd5V2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption-customer-key-MD5"
          },
          "Metadata": {
            "location": "header",
            "type": "object",
            "sentAs": "meta-",
            "withPrefix": true
          },
          "MetadataObs": {
            "location": "header",
            "type": "object",
            "sentAs": "x-obs-meta-"
          },
          "MetadataV2": {
            "location": "header",
            "type": "object",
            "sentAs": "x-amz-meta-"
          }
        }
      },
      "CopyObject": {
        "httpMethod": "PUT",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "ACL": {
            "location": "header",
            "sentAs": "acl",
            "withPrefix": true,
            "type": "adapter"
          },
          "GrantRead": {
            "location": "header",
            "sentAs": "grant-read",
            "withPrefix": true
          },
          "GrantReadAcp": {
            "location": "header",
            "sentAs": "grant-read-acp",
            "withPrefix": true
          },
          "GrantWriteAcp": {
            "location": "header",
            "sentAs": "grant-write-acp",
            "withPrefix": true
          },
          "GrantFullControl": {
            "location": "header",
            "sentAs": "grant-full-control",
            "withPrefix": true
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true,
            "type": "adapter"
          },
          "CopySource": {
            "required": true,
            "location": "header",
            "sentAs": "copy-source",
            "withPrefix": true,
            "skipEncoding": true
          },
          "CopySourceIfMatch": {
            "location": "header",
            "sentAs": "copy-source-if-match",
            "withPrefix": true
          },
          "CopySourceIfModifiedSince": {
            "location": "header",
            "sentAs": "copy-source-if-modified-since",
            "withPrefix": true
          },
          "CopySourceIfNoneMatch": {
            "location": "header",
            "sentAs": "copy-source-if-none-match",
            "withPrefix": true
          },
          "CopySourceIfUnmodifiedSince": {
            "location": "header",
            "sentAs": "copy-source-if-unmodified-since",
            "withPrefix": true
          },
          "ContentType": {
            "location": "header",
            "sentAs": "Content-Type"
          },
          "ContentEncoding": {
            "location": "header",
            "sentAs": "content-encoding"
          },
          "ContentLanguage": {
            "location": "header",
            "sentAs": "content-language"
          },
          "ContentDisposition": {
            "location": "header",
            "sentAs": "content-disposition"
          },
          "CacheControl": {
            "location": "header",
            "sentAs": "cache-control"
          },
          "TagDirective": {
            "location": "header",
            "sentAs": "tagging-directive",
            "withPrefix": true
          },
          "Tags": {
            "location": "header",
            "sentAs": "tagging",
            "withPrefix": true
          },
          "Expires": {
            "location": "header",
            "sentAs": "expires"
          },
          "Metadata": {
            "type": "object",
            "location": "header",
            "sentAs": "meta-",
            "withPrefix": true
          },
          "MetadataDirective": {
            "location": "header",
            "sentAs": "metadata-directive",
            "withPrefix": true
          },
          "WebsiteRedirectLocation": {
            "location": "header",
            "sentAs": "website-redirect-location",
            "withPrefix": true
          },
          "SuccessActionRedirect": {
            "location": "header",
            "sentAs": "success-action-redirect"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true,
            "type": "adapter"
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKey": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key",
            "type": "password",
            "withPrefix": true
          },
          "CopySourceSseC": {
            "location": "header",
            "sentAs": "copy-source-server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "CopySourceSseCKey": {
            "location": "header",
            "sentAs": "copy-source-server-side-encryption-customer-key",
            "type": "password",
            "withPrefix": true
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "CopyObjectOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "CopyObjectResult"
        },
        "parameters": {
          "VersionId": {
            "location": "header",
            "sentAs": "version-id",
            "withPrefix": true
          },
          "VersionIdObs": {
            "location": "header",
            "sentAs": "x-obs-version-id"
          },
          "VersionIdV2": {
            "location": "header",
            "sentAs": "x-amz-version-id"
          },
          "CopySourceVersionId": {
            "location": "header",
            "sentAs": "copy-source-version-id",
            "withPrefix": true
          },
          "CopySourceVersionIdObs": {
            "location": "header",
            "sentAs": "x-obs-copy-source-version-id"
          },
          "CopySourceVersionIdV2": {
            "location": "header",
            "sentAs": "x-amz-copy-source-version-id"
          },
          "ETag": {
            "location": "xml",
            "sentAs": "ETag"
          },
          "LastModified": {
            "location": "xml",
            "sentAs": "LastModified"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true
          },
          "SseKmsObs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption",
            "type": "adapter"
          },
          "SseKmsV2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption",
            "type": "adapter"
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseKmsKeyObs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption-kms-key-id"
          },
          "SseKmsKeyV2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption-kms-key-id"
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCObs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption-customer-algorithm"
          },
          "SseCV2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption-customer-algorithm"
          },
          "SseCKeyMd5": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key-MD5",
            "withPrefix": true
          },
          "SseCKeyMd5Obs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption-customer-key-MD5"
          },
          "SseCKeyMd5V2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption-customer-key-MD5"
          }
        }
      },
      "RestoreObject": {
        "httpMethod": "POST",
        "urlPath": "restore",
        "data": {
          "xmlRoot": "RestoreRequest",
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "VersionId": {
            "location": "urlPath",
            "sentAs": "versionId"
          },
          "Days": {
            "location": "xml",
            "sentAs": "Days"
          },
          "Tier": {
            "wrapper": "RestoreJob",
            "location": "xml",
            "sentAs": "Tier"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetObjectMetadata": {
        "httpMethod": "HEAD",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "VersionId": {
            "location": "urlPath",
            "sentAs": "versionId"
          },
          "Origin": {
            "location": "header",
            "sentAs": "Origin"
          },
          "RequestHeader": {
            "location": "header",
            "sentAs": "Access-Control-Request-Headers"
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKey": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key",
            "type": "password",
            "withPrefix": true
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetObjectMetadataOutput": {
        "parameters": {
          "Expiration": {
            "location": "header",
            "sentAs": "expiration",
            "withPrefix": true
          },
          "ExpirationObs": {
            "location": "header",
            "sentAs": "x-obs-expiration"
          },
          "ExpirationV2": {
            "location": "header",
            "sentAs": "x-amz-expiration"
          },
          "LastModified": {
            "location": "header",
            "sentAs": "Last-Modified"
          },
          "ContentLength": {
            "location": "header",
            "sentAs": "Content-Length"
          },
          "ContentType": {
            "location": "header",
            "sentAs": "Content-Type"
          },
          "CacheControl": {
            "location": "header",
            "sentAs": "Cache-Control"
          },
          "ContentDisposition": {
            "location": "header",
            "sentAs": "Content-Disposition"
          },
          "ContentLanguage": {
            "location": "header",
            "sentAs": "Content-Language"
          },
          "ContentEncoding": {
            "location": "header",
            "sentAs": "Content-Encoding"
          },
          "TaggingCount": {
            "location": "header",
            "sentAs": "tagging-count",
            "withPrefix": true
          },
          "Expires": {
            "location": "header",
            "sentAs": "Expires"
          },
          "ETag": {
            "location": "header",
            "sentAs": "etag"
          },
          "VersionId": {
            "location": "header",
            "sentAs": "version-id",
            "withPrefix": true
          },
          "VersionIdObs": {
            "location": "header",
            "sentAs": "x-obs-version-id"
          },
          "VersionIdV2": {
            "location": "header",
            "sentAs": "x-amz-version-id"
          },
          "WebsiteRedirectLocation": {
            "location": "header",
            "sentAs": "website-redirect-location",
            "withPrefix": true
          },
          "WebsiteRedirectLocationObs": {
            "location": "header",
            "sentAs": "x-obs-website-redirect-location"
          },
          "WebsiteRedirectLocationV2": {
            "location": "header",
            "sentAs": "x-amz-website-redirect-location"
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true
          },
          "StorageClassObs": {
            "location": "header",
            "sentAs": "x-obs-storage-class"
          },
          "StorageClassV2": {
            "location": "header",
            "sentAs": "x-amz-storage-class"
          },
          "Restore": {
            "location": "header",
            "sentAs": "restore",
            "withPrefix": true
          },
          "RestoreObs": {
            "location": "header",
            "sentAs": "x-obs-restore"
          },
          "RestoreV2": {
            "location": "header",
            "sentAs": "x-amz-restore"
          },
          "ObjectType": {
            "location": "header",
            "sentAs": "object-type",
            "withPrefix": true
          },
          "ObjectTypeObs": {
            "location": "header",
            "sentAs": "x-obs-object-type"
          },
          "ObjectTypeV2": {
            "location": "header",
            "sentAs": "x-amz-object-type"
          },
          "NextPosition": {
            "location": "header",
            "sentAs": "next-append-position",
            "withPrefix": true
          },
          "NextPositionObs": {
            "location": "header",
            "sentAs": "x-obs-next-append-position"
          },
          "NextPositionV2": {
            "location": "header",
            "sentAs": "x-amz-next-append-position"
          },
          "AllowOrigin": {
            "location": "header",
            "sentAs": "access-control-allow-origin"
          },
          "MaxAgeSeconds": {
            "location": "header",
            "sentAs": "access-control-max-age"
          },
          "ExposeHeader": {
            "location": "header",
            "sentAs": "access-control-expose-headers"
          },
          "AllowMethod": {
            "location": "header",
            "sentAs": "access-control-allow-methods"
          },
          "AllowHeader": {
            "location": "header",
            "sentAs": "access-control-allow-headers"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true
          },
          "SseKmsObs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption",
            "type": "adapter"
          },
          "SseKmsV2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption",
            "type": "adapter"
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCObs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption-customer-algorithm"
          },
          "SseCV2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption-customer-algorithm"
          },
          "SseCKeyMd5": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key-MD5",
            "withPrefix": true
          },
          "SseCKeyMd5Obs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption-customer-key-MD5"
          },
          "SseCKeyMd5V2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption-customer-key-MD5"
          },
          "Metadata": {
            "location": "header",
            "type": "object",
            "sentAs": "meta-",
            "withPrefix": true
          },
          "MetadataObs": {
            "location": "header",
            "type": "object",
            "sentAs": "x-obs-meta-"
          },
          "MetadataV2": {
            "location": "header",
            "type": "object",
            "sentAs": "x-amz-meta-"
          },
          "ObjectLockMode": {
            "location": "header",
            "sentAs": "object-lock-mode",
            "withPrefix": true
          },
          "ObjectLockModeObs": {
            "location": "header",
            "sentAs": "x-obs-object-lock-mode"
          },
          "ObjectLockModeV2": {
            "location": "header",
            "sentAs": "x-amz-object-lock-mode"
          },
          "ObjectLockRetainUntilDate": {
            "location": "header",
            "sentAs": "object-lock-retain-until-date",
            "withPrefix": true
          },
          "ObjectLockRetainUntilDateObs": {
            "location": "header",
            "sentAs": "x-obs-object-lock-retain-until-date"
          },
          "ObjectLockRetainUntilDateV2": {
            "location": "header",
            "sentAs": "x-amz-object-lock-retain-until-date"
          },
          "ObjectLockLegalHold": {
            "location": "header",
            "sentAs": "object-lock-legal-hold",
            "withPrefix": true
          },
          "ObjectLockLegalHoldObs": {
            "location": "header",
            "sentAs": "x-obs-object-lock-legal-hold"
          },
          "ObjectLockLegalHoldV2": {
            "location": "header",
            "sentAs": "x-amz-object-lock-legal-hold"
          }
        }
      },
      "SetObjectMetadata": {
        "httpMethod": "PUT",
        "urlPath": "metadata",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "VersionId": {
            "location": "urlPath",
            "sentAs": "versionId"
          },
          "Origin": {
            "location": "header",
            "sentAs": "Origin"
          },
          "RequestHeader": {
            "location": "header",
            "sentAs": "Access-Control-Request-Headers"
          },
          "CacheControl": {
            "location": "header",
            "sentAs": "Cache-Control"
          },
          "ContentDisposition": {
            "location": "header",
            "sentAs": "Content-Disposition",
            "encodingSafe": ' ;/?:@&=+$,"'
          },
          "ContentLanguage": {
            "location": "header",
            "sentAs": "Content-Language"
          },
          "ContentEncoding": {
            "location": "header",
            "sentAs": "Content-Encoding"
          },
          "ContentType": {
            "location": "header",
            "sentAs": "Content-Type"
          },
          "Tags": {
            "location": "header",
            "sentAs": "tagging",
            "withPrefix": true
          },
          "Expires": {
            "location": "header",
            "sentAs": "Expires"
          },
          "Metadata": {
            "type": "object",
            "location": "header",
            "sentAs": "meta-",
            "withPrefix": true
          },
          "MetadataDirective": {
            "location": "header",
            "sentAs": "metadata-directive",
            "withPrefix": true
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true,
            "type": "adapter"
          },
          "WebsiteRedirectLocation": {
            "location": "header",
            "sentAs": "website-redirect-location",
            "withPrefix": true
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "SetObjectMetadataOutput": {
        "parameters": {
          "Expires": {
            "location": "header",
            "sentAs": "Expires"
          },
          "ContentEncoding": {
            "location": "header",
            "sentAs": "Content-Encoding"
          },
          "ContentType": {
            "location": "header",
            "sentAs": "Content-Type"
          },
          "ContentLanguage": {
            "location": "header",
            "sentAs": "Content-Language"
          },
          "CacheControl": {
            "location": "header",
            "sentAs": "Cache-Control"
          },
          "ContentDisposition": {
            "location": "header",
            "sentAs": "Content-Disposition"
          },
          "WebsiteRedirectLocation": {
            "location": "header",
            "sentAs": "website-redirect-location",
            "withPrefix": true
          },
          "WebsiteRedirectLocationObs": {
            "location": "header",
            "sentAs": "x-obs-website-redirect-location"
          },
          "WebsiteRedirectLocationV2": {
            "location": "header",
            "sentAs": "x-amz-website-redirect-location"
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true
          },
          "StorageClassObs": {
            "location": "header",
            "sentAs": "x-obs-storage-class"
          },
          "StorageClassV2": {
            "location": "header",
            "sentAs": "x-amz-storage-class"
          },
          "Metadata": {
            "location": "header",
            "type": "object",
            "sentAs": "meta-",
            "withPrefix": true
          },
          "MetadataObs": {
            "location": "header",
            "type": "object",
            "sentAs": "x-obs-meta-"
          },
          "MetadataV2": {
            "location": "header",
            "type": "object",
            "sentAs": "x-amz-meta-"
          },
          "MetadataDirective": {
            "location": "header",
            "sentAs": "metadata-directive",
            "withPrefix": true
          }
        }
      },
      "SetObjectAcl": {
        "httpMethod": "PUT",
        "urlPath": "acl",
        "data": {
          "xmlRoot": "AccessControlPolicy"
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "VersionId": {
            "location": "urlPath",
            "sentAs": "versionId"
          },
          "ACL": {
            "location": "header",
            "sentAs": "acl",
            "withPrefix": true,
            "type": "adapter"
          },
          "Delivered": {
            "location": "xml",
            "sentAs": "Delivered"
          },
          "Owner": owner,
          "Grants": grants,
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "SetObjectAclOutput": {
        "parameters": {
          "VersionId": {
            "location": "header",
            "sentAs": "version-id",
            "withPrefix": true
          },
          "VersionIdObs": {
            "location": "header",
            "sentAs": "x-obs-version-id"
          },
          "VersionIdV2": {
            "location": "header",
            "sentAs": "x-amz-version-id"
          }
        }
      },
      "GetObjectAcl": {
        "httpMethod": "GET",
        "urlPath": "acl",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "VersionId": {
            "location": "urlPath",
            "sentAs": "versionId"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetObjectAclOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "AccessControlPolicy"
        },
        "parameters": {
          "VersionId": {
            "location": "header",
            "sentAs": "version-id",
            "withPrefix": true
          },
          "VersionIdObs": {
            "location": "header",
            "sentAs": "x-obs-version-id"
          },
          "VersionIdV2": {
            "location": "header",
            "sentAs": "x-amz-version-id"
          },
          "Delivered": {
            "location": "xml",
            "sentAs": "Delivered"
          },
          "Owner": owner,
          "Grants": grants
        }
      },
      "SetObjectTagging": {
        "httpMethod": "PUT",
        "urlPath": "tagging",
        "data": {
          "xmlRoot": "Tagging",
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "VersionId": {
            "location": "urlPath",
            "sentAs": "versionId"
          },
          "Tags": tagSet
        }
      },
      "GetObjectTagging": {
        "httpMethod": "GET",
        "urlPath": "tagging",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "VersionId": {
            "location": "urlPath",
            "sentAs": "versionId"
          }
        }
      },
      "GetObjectTaggingOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "Tagging"
        },
        "parameters": {
          "Tags": tagSet
        }
      },
      "DeleteObjectTagging": {
        "httpMethod": "DELETE",
        "urlPath": "tagging",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "VersionId": {
            "location": "urlPath",
            "sentAs": "versionId"
          }
        }
      },
      "DeleteObject": {
        "httpMethod": "DELETE",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "VersionId": {
            "location": "urlPath",
            "sentAs": "versionId"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "DeleteObjectOutput": {
        "parameters": {
          "VersionId": {
            "location": "header",
            "sentAs": "version-id",
            "withPrefix": true
          },
          "VersionIdObs": {
            "location": "header",
            "sentAs": "x-obs-version-id"
          },
          "VersionIdV2": {
            "location": "header",
            "sentAs": "x-amz-version-id"
          },
          "DeleteMarker": {
            "location": "header",
            "sentAs": "delete-marker",
            "withPrefix": true
          },
          "DeleteMarkerObs": {
            "location": "header",
            "sentAs": "x-obs-delete-marker"
          },
          "DeleteMarkerV2": {
            "location": "header",
            "sentAs": "x-amz-delete-marker"
          }
        }
      },
      "DeleteObjects": {
        "httpMethod": "POST",
        "urlPath": "delete",
        "data": {
          "xmlRoot": "Delete",
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Quiet": {
            "location": "xml",
            "sentAs": "Quiet"
          },
          "EncodingType": {
            "location": "xml",
            "sentAs": "EncodingType"
          },
          "Objects": {
            "required": true,
            "type": "array",
            "location": "xml",
            "sentAs": "Object",
            "items": {
              "type": "object",
              "parameters": {
                "Key": {
                  "sentAs": "Key"
                },
                "VersionId": {
                  "sentAs": "VersionId"
                }
              }
            }
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "DeleteObjectsOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "DeleteResult"
        },
        "parameters": {
          "Deleteds": {
            "type": "array",
            "location": "xml",
            "sentAs": "Deleted",
            "items": {
              "type": "object",
              "parameters": {
                "Key": {
                  "decode": true,
                  "sentAs": "Key"
                },
                "VersionId": {
                  "sentAs": "VersionId"
                },
                "DeleteMarker": {
                  "sentAs": "DeleteMarker"
                },
                "DeleteMarkerVersionId": {
                  "sentAs": "DeleteMarkerVersionId"
                }
              }
            }
          },
          "Errors": {
            "type": "array",
            "location": "xml",
            "sentAs": "Error",
            "items": {
              "type": "object",
              "parameters": {
                "Key": {
                  "sentAs": "Key"
                },
                "VersionId": {
                  "sentAs": "VersionId"
                },
                "Code": {
                  "sentAs": "Code"
                },
                "Message": {
                  "sentAs": "Message"
                }
              }
            }
          },
          "EncodingType": {
            "location": "xml",
            "sentAs": "EncodingType"
          }
        }
      },
      "InitiateMultipartUpload": {
        "httpMethod": "POST",
        "urlPath": "uploads",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "ACL": {
            "location": "header",
            "sentAs": "acl",
            "withPrefix": true,
            "type": "adapter"
          },
          "GrantRead": {
            "location": "header",
            "sentAs": "grant-read",
            "withPrefix": true
          },
          "GrantReadAcp": {
            "location": "header",
            "sentAs": "grant-read-acp",
            "withPrefix": true
          },
          "GrantWriteAcp": {
            "location": "header",
            "sentAs": "grant-write-acp",
            "withPrefix": true
          },
          "GrantFullControl": {
            "location": "header",
            "sentAs": "grant-full-control",
            "withPrefix": true
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true,
            "type": "adapter"
          },
          "Metadata": {
            "type": "object",
            "location": "header",
            "sentAs": "meta-",
            "withPrefix": true
          },
          "CacheControl": {
            "location": "header",
            "sentAs": "Cache-Control"
          },
          "ContentDisposition": {
            "location": "header",
            "sentAs": "Content-Disposition",
            "encodingSafe": ' ;/?:@&=+$,"'
          },
          "ContentLanguage": {
            "location": "header",
            "sentAs": "Content-Language"
          },
          "ContentEncoding": {
            "location": "header",
            "sentAs": "Content-Encoding"
          },
          "WebsiteRedirectLocation": {
            "location": "header",
            "sentAs": "website-redirect-location",
            "withPrefix": true
          },
          "Tags": {
            "location": "header",
            "sentAs": "tagging",
            "withPrefix": true
          },
          "Expires": {
            "location": "header",
            "sentAs": "expires",
            "type": "number",
            "withPrefix": true
          },
          "ContentType": {
            "location": "header",
            "sentAs": "Content-Type"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true,
            "type": "adapter"
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKey": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key",
            "type": "password",
            "withPrefix": true
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          },
          "EncodingType": {
            "location": "urlPath",
            "sentAs": "encoding-type"
          }
        }
      },
      "InitiateMultipartUploadOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "InitiateMultipartUploadResult"
        },
        "parameters": {
          "Bucket": {
            "location": "xml",
            "sentAs": "Bucket"
          },
          "Key": {
            "location": "xml",
            "sentAs": "Key"
          },
          "UploadId": {
            "location": "xml",
            "sentAs": "UploadId"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKeyMd5": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key-MD5",
            "withPrefix": true
          },
          "EncodingType": {
            "location": "xml",
            "sentAs": "EncodingType"
          }
        }
      },
      "ListMultipartUploads": {
        "httpMethod": "GET",
        "urlPath": "uploads",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Delimiter": {
            "location": "urlPath",
            "sentAs": "delimiter"
          },
          "KeyMarker": {
            "location": "urlPath",
            "sentAs": "key-marker"
          },
          "MaxUploads": {
            "type": "number",
            "location": "urlPath",
            "sentAs": "max-uploads"
          },
          "Prefix": {
            "location": "urlPath",
            "sentAs": "prefix"
          },
          "UploadIdMarker": {
            "location": "urlPath",
            "sentAs": "upload-id-marker"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          },
          "EncodingType": {
            "location": "urlPath",
            "sentAs": "encoding-type"
          }
        }
      },
      "ListMultipartUploadsOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ListMultipartUploadsResult"
        },
        "parameters": {
          "Bucket": {
            "location": "xml",
            "sentAs": "Bucket"
          },
          "KeyMarker": {
            "decode": true,
            "location": "xml",
            "sentAs": "KeyMarker"
          },
          "UploadIdMarker": {
            "location": "xml",
            "sentAs": "UploadIdMarker"
          },
          "NextKeyMarker": {
            "decode": true,
            "location": "xml",
            "sentAs": "NextKeyMarker"
          },
          "Prefix": {
            "decode": true,
            "location": "xml",
            "sentAs": "Prefix"
          },
          "Delimiter": {
            "decode": true,
            "location": "xml",
            "sentAs": "Delimiter"
          },
          "NextUploadIdMarker": {
            "location": "xml",
            "sentAs": "NextUploadIdMarker"
          },
          "MaxUploads": {
            "location": "xml",
            "sentAs": "MaxUploads"
          },
          "IsTruncated": {
            "location": "xml",
            "sentAs": "IsTruncated"
          },
          "EncodingType": {
            "location": "xml",
            "sentAs": "EncodingType"
          },
          "Uploads": {
            "type": "array",
            "location": "xml",
            "sentAs": "Upload",
            "items": {
              "type": "object",
              "parameters": {
                "UploadId": {
                  "sentAs": "UploadId"
                },
                "Key": {
                  "decode": true,
                  "sentAs": "Key"
                },
                "Initiated": {
                  "sentAs": "Initiated"
                },
                "StorageClass": {
                  "sentAs": "StorageClass"
                },
                "Owner": owner,
                "Initiator": initiator
              }
            }
          },
          "CommonPrefixes": commonPrefixes
        }
      },
      "UploadPart": {
        "httpMethod": "PUT",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "PartNumber": {
            "required": true,
            "type": "number",
            "location": "urlPath",
            "sentAs": "partNumber"
          },
          "UploadId": {
            "required": true,
            "location": "urlPath",
            "sentAs": "uploadId"
          },
          "ContentMD5": {
            "location": "header",
            "sentAs": "Content-MD5"
          },
          "ContentSHA256": {
            "location": "header",
            "sentAs": "content-sha256",
            "withPrefix": true
          },
          "Body": {
            "location": "body"
          },
          "SourceFile": {
            "type": "srcFile"
          },
          "Offset": {
            "type": "plain"
          },
          "PartSize": {
            "type": "plain"
          },
          "ProgressCallback": {
            "type": "plain"
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKey": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key",
            "type": "password",
            "withPrefix": true
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "UploadPartOutput": {
        "parameters": {
          "ETag": {
            "location": "header",
            "sentAs": "etag"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKeyMd5": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key-MD5",
            "withPrefix": true
          }
        }
      },
      "ListParts": {
        "httpMethod": "GET",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "UploadId": {
            "required": true,
            "location": "urlPath",
            "sentAs": "uploadId"
          },
          "MaxParts": {
            "type": "number",
            "location": "urlPath",
            "sentAs": "max-parts"
          },
          "PartNumberMarker": {
            "type": "number",
            "location": "urlPath",
            "sentAs": "part-number-marker"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          },
          "EncodingType": {
            "location": "urlPath",
            "sentAs": "encoding-type"
          }
        }
      },
      "ListPartsOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ListPartsResult"
        },
        "parameters": {
          "Bucket": {
            "location": "xml",
            "sentAs": "Bucket"
          },
          "Key": {
            "decode": true,
            "location": "xml",
            "sentAs": "Key"
          },
          "UploadId": {
            "location": "xml",
            "sentAs": "UploadId"
          },
          "PartNumberMarker": {
            "location": "xml",
            "sentAs": "PartNumberMarker"
          },
          "NextPartNumberMarker": {
            "location": "xml",
            "sentAs": "NextPartNumberMarker"
          },
          "MaxParts": {
            "location": "xml",
            "sentAs": "MaxParts"
          },
          "IsTruncated": {
            "location": "xml",
            "sentAs": "IsTruncated"
          },
          "StorageClass": {
            "location": "xml",
            "sentAs": "StorageClass"
          },
          "EncodingType": {
            "location": "urlPath",
            "sentAs": "EncodingType"
          },
          "Initiator": initiator,
          "Owner": owner,
          "Parts": {
            "type": "array",
            "location": "xml",
            "sentAs": "Part",
            "items": {
              "type": "object",
              "parameters": {
                "PartNumber": {
                  "sentAs": "PartNumber"
                },
                "LastModified": {
                  "sentAs": "LastModified"
                },
                "ETag": {
                  "sentAs": "ETag"
                },
                "Size": {
                  "sentAs": "Size"
                }
              }
            }
          }
        }
      },
      "CopyPart": {
        "httpMethod": "PUT",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "PartNumber": {
            "required": true,
            "location": "urlPath",
            "sentAs": "partNumber",
            "type": "number"
          },
          "UploadId": {
            "required": true,
            "location": "urlPath",
            "sentAs": "uploadId"
          },
          "CopySource": {
            "required": true,
            "location": "header",
            "sentAs": "copy-source",
            "skipEncoding": true,
            "withPrefix": true
          },
          "CopySourceRange": {
            "location": "header",
            "sentAs": "copy-source-range",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKey": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key",
            "type": "password",
            "withPrefix": true
          },
          "CopySourceSseC": {
            "location": "header",
            "sentAs": "copy-source-server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "CopySourceSseCKey": {
            "location": "header",
            "sentAs": "copy-source-server-side-encryption-customer-key",
            "type": "password",
            "withPrefix": true
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "CopyPartOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "CopyPartResult"
        },
        "parameters": {
          "LastModified": {
            "location": "xml",
            "sentAs": "LastModified"
          },
          "ETag": {
            "location": "xml",
            "sentAs": "ETag"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKeyMd5": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key-MD5",
            "withPrefix": true
          }
        }
      },
      "AbortMultipartUpload": {
        "httpMethod": "DELETE",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "UploadId": {
            "required": true,
            "location": "urlPath",
            "sentAs": "uploadId"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "CompleteMultipartUpload": {
        "httpMethod": "POST",
        "data": {
          "xmlRoot": "CompleteMultipartUpload"
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "UploadId": {
            "required": true,
            "location": "urlPath",
            "sentAs": "uploadId"
          },
          "EncodingType": {
            "location": "urlPath",
            "sentAs": "encoding-type"
          },
          "Parts": {
            "required": true,
            "type": "array",
            "location": "xml",
            "sentAs": "Part",
            "items": {
              "type": "object",
              "parameters": {
                "PartNumber": {
                  "sentAs": "PartNumber"
                },
                "ETag": {
                  "sentAs": "ETag"
                }
              }
            }
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "CompleteMultipartUploadOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "CompleteMultipartUploadResult"
        },
        "parameters": {
          "VersionId": {
            "location": "header",
            "sentAs": "version-id",
            "withPrefix": true
          },
          "Location": {
            "location": "xml",
            "sentAs": "Location"
          },
          "Bucket": {
            "location": "xml",
            "sentAs": "Bucket"
          },
          "Key": {
            "decode": true,
            "location": "xml",
            "sentAs": "Key"
          },
          "ETag": {
            "location": "xml",
            "sentAs": "ETag"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKeyMd5": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key-MD5",
            "withPrefix": true
          },
          "EncodingType": {
            "location": "xml",
            "sentAs": "EncodingType"
          }
        }
      },
      "OptionsObject": {
        "httpMethod": "OPTIONS",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "Origin": {
            "required": true,
            "location": "header",
            "sentAs": "Origin"
          },
          "AccessControlRequestMethods": {
            "required": true,
            "type": "array",
            "location": "header",
            "sentAs": "Access-Control-Request-Method",
            "items": {
              "type": "string"
            }
          },
          "AccessControlRequestHeaders": {
            "type": "array",
            "location": "header",
            "sentAs": "Access-Control-Request-Headers",
            "items": {
              "type": "string"
            }
          }
        }
      },
      "OptionsObjectOutput": {
        "parameters": {
          "AllowOrigin": {
            "location": "header",
            "sentAs": "access-control-allow-origin"
          },
          "AllowHeader": {
            "location": "header",
            "sentAs": "access-control-allow-headers"
          },
          "AllowMethod": {
            "location": "header",
            "sentAs": "access-control-allow-methods"
          },
          "ExposeHeader": {
            "location": "header",
            "sentAs": "access-control-expose-headers"
          },
          "MaxAgeSeconds": {
            "location": "header",
            "sentAs": "access-control-max-age"
          }
        }
      },
      "GetBucketDirectColdAccess": {
        "httpMethod": "GET",
        "urlPath": "directcoldaccess",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketDirectColdAccessOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "DirectColdAccessConfiguration"
        },
        "parameters": {
          "Status": {
            "location": "xml",
            "sentAs": "Status"
          }
        }
      },
      "SetBucketDirectColdAccess": {
        "httpMethod": "PUT",
        "urlPath": "directcoldaccess",
        "data": {
          "xmlRoot": "DirectColdAccessConfiguration",
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Status": {
            "required": true,
            "location": "xml",
            "sentAs": "Status"
          }
        }
      },
      "SetBucketDirectColdAccessOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "DirectColdAccessConfiguration"
        },
        "parameters": {
          "Status": {
            "location": "xml",
            "sentAs": "Status"
          }
        }
      },
      "DeleteBucketDirectColdAccess": {
        "httpMethod": "DELETE",
        "urlPath": "directcoldaccess",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "DeleteBucketDirectColdAccessOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "DirectColdAccessConfiguration"
        },
        "parameters": {
          "Status": {
            "location": "xml",
            "sentAs": "Status"
          }
        }
      },
      "GetBucketEncryption": {
        "httpMethod": "GET",
        "urlPath": "encryption",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketEncryptionOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ServerSideEncryptionConfiguration"
        },
        "parameters": {
          "Rule": {
            "type": "object",
            "location": "xml",
            "sentAs": "Rule",
            "parameters": {
              "ApplyServerSideEncryptionByDefault": {
                "type": "object",
                "sentAs": "ApplyServerSideEncryptionByDefault",
                "parameters": {
                  "SSEAlgorithm": {
                    "sentAs": "SSEAlgorithm"
                  },
                  "KMSMasterKeyID": {
                    "sentAs": "KMSMasterKeyID"
                  }
                }
              }
            }
          }
        }
      },
      "SetBucketEncryption": {
        "httpMethod": "PUT",
        "urlPath": "encryption",
        "data": {
          "xmlRoot": "ServerSideEncryptionConfiguration"
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Rule": bucketEncryptionRule
        }
      },
      "SetBucketEncryptionOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ServerSideEncryptionConfiguration"
        },
        "parameters": {
          "Rule": bucketEncryptionRule
        }
      },
      "DeleteBucketEncryption": {
        "httpMethod": "DELETE",
        "urlPath": "encryption",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "DeleteBucketEncryptionOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ServerSideEncryptionConfiguration"
        },
        "parameters": {
          "Rule": bucketEncryptionRule
        }
      },
      "PutBucketPublicAccessBlock": {
        "httpMethod": "PUT",
        "urlPath": "publicAccessBlock",
        "data": {
          "xmlRoot": "PublicAccessBlockConfiguration"
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          ...PublicAccessBlockBody
        }
      },
      "GetBucketPublicAccessBlock": {
        "httpMethod": "GET",
        "urlPath": "publicAccessBlock",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketPublicAccessBlockOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "PublicAccessBlockConfiguration"
        },
        "parameters": {
          ...PublicAccessBlockBody
        }
      },
      "DeleteBucketPublicAccessBlock": {
        "httpMethod": "DELETE",
        "urlPath": "publicAccessBlock",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketPolicyPublicStatus": {
        "httpMethod": "GET",
        "urlPath": "policyStatus",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketPolicyPublicStatusOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "PolicyStatus"
        },
        "parameters": {
          "IsPublic": {
            "location": "xml",
            "sentAs": "IsPublic"
          }
        }
      },
      "GetBucketPublicStatus": {
        "httpMethod": "GET",
        "urlPath": "bucketStatus",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketPublicStatusOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "BucketStatus"
        },
        "parameters": {
          "IsPublic": {
            "location": "xml",
            "sentAs": "IsPublic"
          }
        }
      },
      "SetBucketCustomDomain": {
        "httpMethod": "PUT",
        // 'urlPath' : 'customdomain',
        "data": {
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "DomainName": {
            "required": true,
            "location": "urlPath",
            "sentAs": "customdomain"
          },
          "DomainBody": CustomDomainCertificateConfig
        }
      },
      "GetBucketCustomDomain": {
        "httpMethod": "GET",
        "urlPath": "customdomain",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri",
            "type": "string"
          }
        }
      },
      "GetBucketCustomDomainOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ListBucketCustomDomainsResult"
        },
        "parameters": {
          "Domains": {
            "location": "xml",
            "sentAs": "Domains",
            "type": "array",
            "items": {
              "type": "object",
              "parameters": {
                "DomainName": {
                  "sentAs": "DomainName"
                },
                "Value": {
                  "sentAs": "CreateTime"
                },
                "CertificateId": {
                  "sentAs": "CertificateId"
                }
              }
            }
          }
        }
      },
      "DeleteBucketCustomDomain": {
        "httpMethod": "DELETE",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "DomainName": {
            "required": true,
            "location": "urlPath",
            "sentAs": "customdomain"
          }
        }
      },
      "SetBucketInventory": {
        "httpMethod": "PUT",
        "urlPath": "inventory",
        "data": {
          "xmlRoot": "InventoryConfiguration",
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "InventoryId": {
            "required": true,
            "location": "urlPath",
            "sentAs": "id"
          },
          "Id": {
            "location": "xml",
            "sentAs": "Id"
          },
          "IsEnabled": {
            "location": "xml",
            "sentAs": "IsEnabled"
          },
          "Filter": {
            "type": "object",
            "location": "xml",
            "sentAs": "Filter",
            "parameters": {
              "Prefix": {
                "sentAs": "Prefix"
              }
            }
          },
          "Destination": {
            "type": "object",
            "location": "xml",
            "sentAs": "Destination",
            "parameters": {
              "Format": {
                "sentAs": "Format"
              },
              "Bucket": {
                "sentAs": "Bucket",
                "type": "adapter"
              },
              "Prefix": {
                "sentAs": "Prefix"
              }
            }
          },
          "Schedule": {
            "type": "object",
            "location": "xml",
            "sentAs": "Schedule",
            "parameters": {
              "Frequency": {
                "sentAs": "Frequency"
              }
            }
          },
          "IncludedObjectVersions": {
            "location": "xml",
            "sentAs": "IncludedObjectVersions"
          },
          "OptionalFields": {
            "type": "object",
            "location": "xml",
            "sentAs": "OptionalFields",
            "parameters": {
              "Field": {
                "type": "array",
                "sentAs": "Field",
                "items": {
                  "type": "string"
                }
              }
            }
          }
        }
      },
      "GetBucketInventory": {
        "httpMethod": "GET",
        "urlPath": "inventory",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "InventoryId": {
            "required": true,
            "location": "urlPath",
            "sentAs": "id"
          }
        }
      },
      "GetBucketInventoryOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "InventoryConfiguration"
        },
        "parameters": {
          "Id": {
            "location": "xml",
            "sentAs": "Id"
          },
          "IsEnabled": {
            "location": "xml",
            "sentAs": "IsEnabled"
          },
          "Filter": {
            "type": "object",
            "location": "xml",
            "sentAs": "Filter",
            "parameters": {
              "Prefix": {
                "sentAs": "Prefix"
              }
            }
          },
          "Destination": {
            "type": "object",
            "location": "xml",
            "sentAs": "Destination",
            "parameters": {
              "Format": {
                "sentAs": "Format"
              },
              "Bucket": {
                "sentAs": "Bucket",
                "type": "adapter"
              },
              "Prefix": {
                "sentAs": "Prefix"
              }
            }
          },
          "Schedule": {
            "type": "object",
            "location": "xml",
            "sentAs": "Schedule",
            "parameters": {
              "Frequency": {
                "sentAs": "Frequency"
              }
            }
          },
          "IncludedObjectVersions": {
            "location": "xml",
            "sentAs": "IncludedObjectVersions"
          },
          "OptionalFields": {
            "type": "object",
            "location": "xml",
            "sentAs": "OptionalFields",
            "parameters": {
              "Field": {
                "type": "array",
                "sentAs": "Field",
                "items": {
                  "type": "string"
                }
              }
            }
          }
        }
      },
      "ListBucketInventory": {
        "httpMethod": "GET",
        "urlPath": "inventory",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "ListBucketInventoryOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ListInventoryConfiguration"
        },
        "parameters": {
          "InventoryConfiguration": {
            "type": "array",
            "location": "xml",
            "sentAs": "InventoryConfiguration",
            "items": {
              "type": "object",
              "parameters": {
                "Id": {
                  "location": "xml",
                  "sentAs": "Id"
                },
                "IsEnabled": {
                  "location": "xml",
                  "sentAs": "IsEnabled"
                },
                "Filter": {
                  "type": "object",
                  "location": "xml",
                  "sentAs": "Filter",
                  "parameters": {
                    "Prefix": {
                      "sentAs": "Prefix"
                    }
                  }
                },
                "Destination": {
                  "type": "object",
                  "location": "xml",
                  "sentAs": "Destination",
                  "parameters": {
                    "Format": {
                      "sentAs": "Format"
                    },
                    "Bucket": {
                      "sentAs": "Bucket",
                      "type": "adapter"
                    },
                    "Prefix": {
                      "sentAs": "Prefix"
                    }
                  }
                },
                "Schedule": {
                  "type": "object",
                  "location": "xml",
                  "sentAs": "Schedule",
                  "parameters": {
                    "Frequency": {
                      "sentAs": "Frequency"
                    }
                  }
                },
                "IncludedObjectVersions": {
                  "location": "xml",
                  "sentAs": "IncludedObjectVersions"
                },
                "OptionalFields": {
                  "type": "object",
                  "location": "xml",
                  "sentAs": "OptionalFields",
                  "parameters": {
                    "Field": {
                      "type": "array",
                      "sentAs": "Field",
                      "items": {
                        "type": "string"
                      }
                    }
                  }
                }
              }
            }
          },
          "IsTruncated": {
            "location": "xml",
            "sentAs": "IsTruncated"
          },
          "ContinuationToken": {
            "location": "xml",
            "sentAs": "ContinuationToken"
          },
          "NextContinuationToken": {
            "location": "xml",
            "sentAs": "NextContinuationToken"
          }
        }
      },
      "DeleteBucketInventory": {
        "httpMethod": "DELETE",
        "urlPath": "inventory",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "InventoryId": {
            "required": true,
            "location": "urlPath",
            "sentAs": "id"
          }
        }
      },
      "SetObjectLockConfiguration": {
        "httpMethod": "PUT",
        "urlPath": "object-lock",
        "data": {
          "xmlRoot": "ObjectLockConfiguration",
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "ObjectLockEnabled": {
            "location": "xml",
            "sentAs": "ObjectLockEnabled"
          },
          "Rule": {
            "type": "object",
            "location": "xml",
            "sentAs": "Rule",
            "parameters": {
              "DefaultRetention": {
                "type": "object",
                "sentAs": "DefaultRetention",
                "parameters": {
                  "Mode": {
                    "sentAs": "Mode"
                  },
                  "Days": {
                    "type": "number",
                    "sentAs": "Days"
                  },
                  "Years": {
                    "type": "number",
                    "sentAs": "Years"
                  }
                }
              }
            }
          }
        }
      },
      "GetObjectLockConfiguration": {
        "httpMethod": "GET",
        "urlPath": "object-lock",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetObjectLockConfigurationOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ObjectLockConfiguration"
        },
        "parameters": {
          "ObjectLockEnabled": {
            "location": "xml",
            "sentAs": "ObjectLockEnabled"
          },
          "Rule": {
            "type": "object",
            "location": "xml",
            "sentAs": "Rule",
            "parameters": {
              "DefaultRetention": {
                "type": "object",
                "sentAs": "DefaultRetention",
                "parameters": {
                  "Mode": {
                    "sentAs": "Mode"
                  },
                  "Days": {
                    "type": "number",
                    "sentAs": "Days"
                  },
                  "Years": {
                    "type": "number",
                    "sentAs": "Years"
                  }
                }
              }
            }
          }
        }
      },
      "SetObjectRetention": {
        "httpMethod": "PUT",
        "urlPath": "retention",
        "data": {
          "xmlRoot": "Retention",
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "VersionId": {
            "location": "urlPath",
            "sentAs": "versionId"
          },
          "Mode": {
            "location": "xml",
            "sentAs": "Mode"
          },
          "RetainUntilDate": {
            "location": "xml",
            "sentAs": "RetainUntilDate"
          }
        }
      },
      "SetBucketMirrorBackToSource": {
        "httpMethod": "PUT",
        "urlPath": "mirrorBackToSource",
        "data": {
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Rules": {
            "location": "body"
          }
        }
      },
      "GetBucketMirrorBackToSource": {
        "httpMethod": "GET",
        "urlPath": "mirrorBackToSource",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketMirrorBackToSourceOutput": {
        "data": {
          "type": "body"
        },
        "parameters": {
          "Rules": {
            "location": "body"
          }
        }
      },
      "DeleteBucketMirrorBackToSource": {
        "httpMethod": "DELETE",
        "urlPath": "mirrorBackToSource",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "SetBucketCompressPolicy": {
        "httpMethod": "PUT",
        "urlPath": "obscompresspolicy",
        "data": {
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Rules": {
            "location": "body"
          }
        }
      },
      "GetBucketCompressPolicy": {
        "httpMethod": "GET",
        "urlPath": "obscompresspolicy",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketCompressPolicyOutput": {
        "data": {
          "type": "body"
        },
        "parameters": {
          "Rules": {
            "location": "body"
          }
        }
      },
      "DeleteBucketCompressPolicy": {
        "httpMethod": "DELETE",
        "urlPath": "obscompresspolicy",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "TruncateObject": {
        "httpMethod": "PUT",
        "urlPath": "truncate",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "Length": {
            "required": true,
            "location": "urlPath",
            "sentAs": "length",
            "type": "number"
          }
        }
      }
    };
    module2.exports = operations;
  }
});

// node_modules/esdk-obs-nodejs/lib/v2Model.js
var require_v2Model = __commonJS({
  "node_modules/esdk-obs-nodejs/lib/v2Model.js"(exports2, module2) {
    var owner = {
      "type": "object",
      "location": "xml",
      "sentAs": "Owner",
      "parameters": {
        "ID": {
          "sentAs": "ID"
        },
        "Name": {
          "sentAs": "DisplayName"
        }
      }
    };
    var initiator = {
      "type": "object",
      "location": "xml",
      "sentAs": "Initiator",
      "parameters": {
        "ID": {
          "sentAs": "ID"
        },
        "Name": {
          "sentAs": "DisplayName"
        }
      }
    };
    var commonPrefixes = {
      "type": "array",
      "location": "xml",
      "sentAs": "CommonPrefixes",
      "items": {
        "type": "object",
        "parameters": {
          "Prefix": {
            "decode": true,
            "sentAs": "Prefix"
          }
        }
      }
    };
    var grants = {
      "type": "array",
      "location": "xml",
      "wrapper": "AccessControlList",
      "sentAs": "Grant",
      "items": {
        "type": "object",
        "parameters": {
          "Grantee": {
            "data": {
              "xsiNamespace": "http://www.w3.org/2001/XMLSchema-instance",
              "xsiType": "Type"
            },
            "type": "object",
            "sentAs": "Grantee",
            "parameters": {
              "Type": {
                "type": "ignore"
              },
              "ID": {
                "sentAs": "ID",
                "notAllowEmpty": true
              },
              "Name": {
                "sentAs": "DisplayName",
                "notAllowEmpty": true
              },
              "URI": {
                "sentAs": "URI",
                "type": "adapter",
                "notAllowEmpty": true
              }
            }
          },
          "Permission": {
            "sentAs": "Permission"
          }
        }
      }
    };
    var loggingEnabled = {
      "type": "object",
      "location": "xml",
      "sentAs": "LoggingEnabled",
      "parameters": {
        "TargetBucket": {
          "sentAs": "TargetBucket"
        },
        "TargetPrefix": {
          "sentAs": "TargetPrefix"
        },
        "TargetGrants": {
          "type": "array",
          "wrapper": "TargetGrants",
          "sentAs": "Grant",
          "items": {
            "type": "object",
            "parameters": {
              "Grantee": {
                "data": {
                  "xsiNamespace": "http://www.w3.org/2001/XMLSchema-instance",
                  "xsiType": "Type"
                },
                "type": "object",
                "sentAs": "Grantee",
                "parameters": {
                  "Type": {
                    "type": "ignore"
                  },
                  "ID": {
                    "sentAs": "ID"
                  },
                  "Name": {
                    "sentAs": "DisplayName"
                  },
                  "URI": {
                    "sentAs": "URI",
                    "type": "adapter"
                  }
                }
              },
              "Permission": {
                "sentAs": "Permission"
              }
            }
          }
        }
      }
    };
    var rules = {
      "required": true,
      "type": "array",
      "location": "xml",
      "sentAs": "Rule",
      "items": {
        "type": "object",
        "parameters": {
          "ID": {
            "sentAs": "ID"
          },
          "Prefix": {
            "sentAs": "Prefix"
          },
          "Status": {
            "sentAs": "Status"
          },
          "Transitions": {
            "type": "array",
            "sentAs": "Transition",
            "items": {
              "type": "object",
              "parameters": {
                "StorageClass": {
                  "sentAs": "StorageClass",
                  "type": "adapter"
                },
                "Date": {
                  "sentAs": "Date"
                },
                "Days": {
                  "type": "number",
                  "sentAs": "Days"
                }
              }
            }
          },
          "Expiration": {
            "type": "object",
            "sentAs": "Expiration",
            "parameters": {
              "Date": {
                "sentAs": "Date"
              },
              "Days": {
                "type": "number",
                "sentAs": "Days"
              }
            }
          },
          "NoncurrentVersionTransitions": {
            "type": "array",
            "sentAs": "NoncurrentVersionTransition",
            "items": {
              "type": "object",
              "parameters": {
                "StorageClass": {
                  "sentAs": "StorageClass",
                  "type": "adapter"
                },
                "NoncurrentDays": {
                  "type": "number",
                  "sentAs": "NoncurrentDays"
                }
              }
            }
          },
          "NoncurrentVersionExpiration": {
            "type": "object",
            "sentAs": "NoncurrentVersionExpiration",
            "parameters": {
              "NoncurrentDays": {
                "type": "number",
                "sentAs": "NoncurrentDays"
              }
            }
          }
        }
      }
    };
    var redirectAllRequestsTo = {
      "type": "object",
      "location": "xml",
      "sentAs": "RedirectAllRequestsTo",
      "parameters": {
        "HostName": {
          "sentAs": "HostName"
        },
        "Protocol": {
          "sentAs": "Protocol"
        }
      }
    };
    var routingRules = {
      "type": "array",
      "wrapper": "RoutingRules",
      "location": "xml",
      "sentAs": "RoutingRule",
      "items": {
        "type": "object",
        "parameters": {
          "Condition": {
            "type": "object",
            "sentAs": "Condition",
            "parameters": {
              "HttpErrorCodeReturnedEquals": {
                "sentAs": "HttpErrorCodeReturnedEquals"
              },
              "KeyPrefixEquals": {
                "sentAs": "KeyPrefixEquals"
              }
            }
          },
          "Redirect": {
            "type": "object",
            "sentAs": "Redirect",
            "parameters": {
              "HostName": {
                "sentAs": "HostName"
              },
              "HttpRedirectCode": {
                "sentAs": "HttpRedirectCode"
              },
              "Protocol": {
                "sentAs": "Protocol"
              },
              "ReplaceKeyPrefixWith": {
                "sentAs": "ReplaceKeyPrefixWith"
              },
              "ReplaceKeyWith": {
                "sentAs": "ReplaceKeyWith"
              }
            }
          }
        }
      }
    };
    var indexDocument = {
      "type": "object",
      "location": "xml",
      "sentAs": "IndexDocument",
      "parameters": {
        "Suffix": {
          "sentAs": "Suffix"
        }
      }
    };
    var errorDocument = {
      "type": "object",
      "location": "xml",
      "sentAs": "ErrorDocument",
      "parameters": {
        "Key": {
          "sentAs": "Key"
        }
      }
    };
    var corsRule = {
      "required": true,
      "type": "array",
      "location": "xml",
      "sentAs": "CORSRule",
      "items": {
        "type": "object",
        "parameters": {
          "ID": {
            "sentAs": "ID"
          },
          "AllowedMethod": {
            "type": "array",
            "sentAs": "AllowedMethod",
            "items": {
              "type": "string"
            }
          },
          "AllowedOrigin": {
            "type": "array",
            "sentAs": "AllowedOrigin",
            "items": {
              "type": "string"
            }
          },
          "AllowedHeader": {
            "type": "array",
            "sentAs": "AllowedHeader",
            "items": {
              "type": "string"
            }
          },
          "MaxAgeSeconds": {
            "type": "number",
            "sentAs": "MaxAgeSeconds"
          },
          "ExposeHeader": {
            "type": "array",
            "sentAs": "ExposeHeader",
            "items": {
              "type": "string"
            }
          }
        }
      }
    };
    var functionGraphConfiguration = {
      "type": "array",
      "location": "xml",
      "sentAs": "FunctionGraphConfiguration",
      "items": {
        "type": "object",
        "location": "xml",
        "parameters": {
          "ID": {
            "sentAs": "Id"
          },
          "Filter": {
            "type": "object",
            "parameters": {
              "FilterRules": {
                "wrapper": "S3Key",
                "type": "array",
                "sentAs": "FilterRule",
                "items": {
                  "type": "object",
                  "parameters": {
                    "Name": {},
                    "Value": {}
                  }
                }
              }
            }
          },
          "FunctionGraph": {},
          "Event": {
            "type": "array",
            "items": {
              "type": "adapter"
            }
          }
        }
      }
    };
    var topicConfiguration = {
      "type": "array",
      "location": "xml",
      "sentAs": "TopicConfiguration",
      "items": {
        "type": "object",
        "location": "xml",
        "parameters": {
          "ID": {
            "sentAs": "Id"
          },
          "Filter": {
            "type": "object",
            "parameters": {
              "FilterRules": {
                "wrapper": "S3Key",
                "type": "array",
                "sentAs": "FilterRule",
                "items": {
                  "type": "object",
                  "parameters": {
                    "Name": {},
                    "Value": {}
                  }
                }
              }
            }
          },
          "Topic": {},
          "Event": {
            "type": "array",
            "items": {
              "type": "adapter"
            }
          }
        }
      }
    };
    var tagSet = {
      "required": true,
      "type": "array",
      "location": "xml",
      "wrapper": "TagSet",
      "sentAs": "Tag",
      "items": {
        "type": "object",
        "parameters": {
          "Key": {
            "sentAs": "Key"
          },
          "Value": {
            "sentAs": "Value"
          }
        }
      }
    };
    var replicationRules = {
      "required": true,
      "type": "array",
      "location": "xml",
      "sentAs": "Rule",
      "items": {
        "type": "object",
        "parameters": {
          "ID": {
            "sentAs": "ID"
          },
          "Prefix": {
            "sentAs": "Prefix"
          },
          "Status": {
            "sentAs": "Status"
          },
          "Destination": {
            "type": "object",
            "sentAs": "Destination",
            "parameters": {
              "Bucket": {
                "sentAs": "Bucket",
                "type": "adapter"
              },
              "StorageClass": {
                "sentAs": "StorageClass",
                "type": "adapter"
              }
            }
          }
        }
      }
    };
    var bucketEncryptionRule = {
      "type": "object",
      "location": "xml",
      "sentAs": "Rule",
      "parameters": {
        "ApplyServerSideEncryptionByDefault": {
          "type": "object",
          "sentAs": "ApplyServerSideEncryptionByDefault",
          "parameters": {
            "SSEAlgorithm": {
              "sentAs": "SSEAlgorithm"
            },
            "KMSMasterKeyID": {
              "sentAs": "KMSMasterKeyID"
            }
          }
        }
      }
    };
    var PublicAccessBlockBody = {
      "BlockPublicAcls": {
        "location": "xml",
        "sentAs": "BlockPublicAcls"
      },
      "IgnorePublicAcls": {
        "location": "xml",
        "sentAs": "IgnorePublicAcls"
      },
      "BlockPublicPolicy": {
        "location": "xml",
        "sentAs": "BlockPublicPolicy"
      },
      "RestrictPublicBuckets": {
        "location": "xml",
        "sentAs": "RestrictPublicBuckets"
      }
    };
    var CustomDomainCertificateConfig = {
      "type": "object",
      "location": "xml",
      "required": false,
      "sentAs": "customDomainCertificateConfig",
      "parameters": {
        "Name": {
          "type": "string",
          "required": true
        },
        "CertificateId": {
          "type": "string"
        },
        "Certificate": {
          "type": "string",
          "required": true
        },
        "CertificateChain": {
          "type": "string"
        },
        "PrivateKey": {
          "type": "string",
          "required": true
        }
      }
    };
    var operations = {
      "CreateBucket": {
        "httpMethod": "PUT",
        "data": {
          "xmlRoot": "CreateBucketConfiguration"
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "ACL": {
            "location": "header",
            "sentAs": "acl",
            "withPrefix": true,
            "type": "adapter"
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "x-default-storage-class",
            "type": "adapter"
          },
          "Location": {
            "location": "xml",
            "sentAs": "LocationConstraint"
          },
          "GrantRead": {
            "location": "header",
            "sentAs": "grant-read",
            "withPrefix": true
          },
          "GrantWrite": {
            "location": "header",
            "sentAs": "grant-write",
            "withPrefix": true
          },
          "GrantReadAcp": {
            "location": "header",
            "sentAs": "grant-read-acp",
            "withPrefix": true
          },
          "GrantWriteAcp": {
            "location": "header",
            "sentAs": "grant-write-acp",
            "withPrefix": true
          },
          "GrantFullControl": {
            "location": "header",
            "sentAs": "grant-full-control",
            "withPrefix": true
          },
          "AzRedundancy": {
            "location": "header",
            "sentAs": "x-obs-az-redundancy"
          },
          "MultiEnterprise": {
            "location": "header",
            "sentAs": "x-obs-az-redundancy"
          },
          "FileInterface": {
            "location": "header",
            "sentAs": "fs-file-interface",
            "withPrefix": true
          }
        }
      },
      "ListBuckets": {
        "httpMethod": "GET",
        "parameters": {
          "QueryLocation": {
            "location": "header",
            "sentAs": "location",
            "type": "boolean",
            "withPrefix": true
          },
          "BucketType": {
            "location": "header",
            "sentAs": "bucket-type",
            "withPrefix": true
          },
          "Marker": {
            "location": "urlPath",
            "sentAs": "marker"
          },
          "MaxKeys": {
            "type": "number",
            "location": "urlPath",
            "sentAs": "max-keys"
          }
        }
      },
      "ListBucketsOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ListAllMyBucketsResult"
        },
        "parameters": {
          "Owner": {
            "type": "object",
            "location": "xml",
            "sentAs": "Owner",
            "parameters": {
              "ID": {
                "sentAs": "ID"
              },
              "Name": {
                "sentAs": "DisplayName"
              }
            }
          },
          "Marker": {
            "location": "xml",
            "sentAs": "Marker"
          },
          "IsTruncated": {
            "location": "xml",
            "sentAs": "IsTruncated"
          },
          "NextMarker": {
            "location": "xml",
            "sentAs": "NextMarker"
          },
          "MaxKeys": {
            "location": "xml",
            "sentAs": "MaxKeys"
          },
          "Buckets": {
            "type": "array",
            "location": "xml",
            "wrapper": "Buckets",
            "sentAs": "Bucket",
            "items": {
              "type": "object",
              "parameters": {
                "BucketName": {
                  "sentAs": "Name"
                },
                "CreationDate": {
                  "sentAs": "CreationDate"
                },
                "Location": {
                  "sentAs": "Location"
                },
                "BucketType": {
                  "sentAs": "BucketType"
                }
              }
            }
          }
        }
      },
      "HeadBucket": {
        "httpMethod": "HEAD",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "HeadApiVersion": {
        "httpMethod": "HEAD",
        "urlPath": "apiversion",
        "parameters": {
          "Bucket": {
            "location": "uri"
          }
        }
      },
      "HeadApiVersionOutput": {
        "parameters": {
          "ApiVersion": {
            "location": "header",
            "sentAs": "x-obs-api"
          }
        }
      },
      "GetBucketMetadata": {
        "httpMethod": "HEAD",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Origin": {
            "location": "header",
            "sentAs": "Origin"
          },
          "RequestHeader": {
            "location": "header",
            "sentAs": "Access-Control-Request-Headers"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketMetadataOutput": {
        "parameters": {
          "StorageClass": {
            "location": "header",
            "sentAs": "x-default-storage-class"
          },
          "ObsVersion": {
            "location": "header",
            "sentAs": "x-obs-version"
          },
          "FsInterface": {
            "location": "header",
            "sentAs": "x-obs-fs-file-interface"
          },
          "Location": {
            "location": "header",
            "sentAs": "bucket-region",
            "withPrefix": true
          },
          "AzRedundancy": {
            "location": "header",
            "sentAs": "x-obs-az-redundancy"
          },
          "AllowOrigin": {
            "location": "header",
            "sentAs": "access-control-allow-origin"
          },
          "MaxAgeSeconds": {
            "location": "header",
            "sentAs": "access-control-max-age"
          },
          "ExposeHeader": {
            "location": "header",
            "sentAs": "access-control-expose-headers"
          },
          "AllowMethod": {
            "location": "header",
            "sentAs": "access-control-allow-methods"
          },
          "AllowHeader": {
            "location": "header",
            "sentAs": "access-control-allow-headers"
          },
          "MultiEnterprise": {
            "location": "header",
            "sentAs": "epid",
            "withPrefix": true
          },
          "ErrorCode": {
            "location": "header",
            "sentAs": "x-amz-error-code"
          },
          "ErrorMessage": {
            "location": "header",
            "sentAs": "x-amz-error-message"
          }
        }
      },
      "DeleteBucket": {
        "httpMethod": "DELETE",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "ListObjects": {
        "httpMethod": "GET",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Prefix": {
            "location": "urlPath",
            "sentAs": "prefix"
          },
          "Marker": {
            "location": "urlPath",
            "sentAs": "marker"
          },
          "MaxKeys": {
            "type": "number",
            "location": "urlPath",
            "sentAs": "max-keys"
          },
          "Delimiter": {
            "location": "urlPath",
            "sentAs": "delimiter"
          },
          "AccessKeyId": {
            "location": "urlPath",
            "sentAs": "AccessKeyId"
          },
          "Signature": {
            "location": "urlPath",
            "sentAs": "Signature"
          },
          "Policy": {
            "location": "urlPath",
            "sentAs": "Policy"
          },
          "SecurityToken": {
            "location": "urlPath",
            "sentAs": "x-amz-security-token"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          },
          "EncodingType": {
            "location": "urlPath",
            "sentAs": "encoding-type"
          }
        }
      },
      "ListObjectsOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ListBucketResult"
        },
        "parameters": {
          "Location": {
            "location": "header",
            "sentAs": "bucket-region",
            "withPrefix": true
          },
          "Bucket": {
            "location": "xml",
            "sentAs": "Name"
          },
          "Delimiter": {
            "decode": true,
            "location": "xml",
            "sentAs": "Delimiter"
          },
          "IsTruncated": {
            "location": "xml",
            "sentAs": "IsTruncated"
          },
          "Prefix": {
            "decode": true,
            "location": "xml",
            "sentAs": "Prefix"
          },
          "Marker": {
            "decode": true,
            "location": "xml",
            "sentAs": "Marker"
          },
          "NextMarker": {
            "decode": true,
            "location": "xml",
            "sentAs": "NextMarker"
          },
          "MaxKeys": {
            "location": "xml",
            "sentAs": "MaxKeys"
          },
          "EncodingType": {
            "location": "xml",
            "sentAs": "EncodingType"
          },
          "Contents": {
            "type": "array",
            "location": "xml",
            "sentAs": "Contents",
            "items": {
              "type": "object",
              "parameters": {
                "Key": {
                  "decode": true,
                  "sentAs": "Key"
                },
                "LastModified": {
                  "sentAs": "LastModified"
                },
                "ETag": {
                  "sentAs": "ETag"
                },
                "Size": {
                  "sentAs": "Size"
                },
                "StorageClass": {
                  "sentAs": "StorageClass"
                },
                "Type": {
                  "sentAs": "Type"
                },
                "Owner": owner
              }
            }
          },
          "CommonPrefixes": commonPrefixes
        }
      },
      "ListVersions": {
        "httpMethod": "GET",
        "urlPath": "versions",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Prefix": {
            "location": "urlPath",
            "sentAs": "prefix"
          },
          "KeyMarker": {
            "location": "urlPath",
            "sentAs": "key-marker"
          },
          "MaxKeys": {
            "type": "number",
            "location": "urlPath",
            "sentAs": "max-keys"
          },
          "Delimiter": {
            "location": "urlPath",
            "sentAs": "delimiter"
          },
          "VersionIdMarker": {
            "location": "urlPath",
            "sentAs": "version-id-marker"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          },
          "EncodingType": {
            "location": "urlPath",
            "sentAs": "encoding-type"
          }
        }
      },
      "ListVersionsOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ListVersionsResult"
        },
        "parameters": {
          "Location": {
            "location": "header",
            "sentAs": "bucket-region",
            "withPrefix": true
          },
          "Bucket": {
            "location": "xml",
            "sentAs": "Name"
          },
          "Prefix": {
            "decode": true,
            "location": "xml",
            "sentAs": "Prefix"
          },
          "Delimiter": {
            "decode": true,
            "location": "xml",
            "sentAs": "Delimiter"
          },
          "KeyMarker": {
            "decode": true,
            "location": "xml",
            "sentAs": "KeyMarker"
          },
          "VersionIdMarker": {
            "location": "xml",
            "sentAs": "VersionIdMarker"
          },
          "NextKeyMarker": {
            "decode": true,
            "location": "xml",
            "sentAs": "NextKeyMarker"
          },
          "NextVersionIdMarker": {
            "location": "xml",
            "sentAs": "NextVersionIdMarker"
          },
          "MaxKeys": {
            "location": "xml",
            "sentAs": "MaxKeys"
          },
          "IsTruncated": {
            "location": "xml",
            "sentAs": "IsTruncated"
          },
          "EncodingType": {
            "location": "xml",
            "sentAs": "EncodingType"
          },
          "Versions": {
            "type": "array",
            "location": "xml",
            "sentAs": "Version",
            "items": {
              "type": "object",
              "parameters": {
                "Key": {
                  "decode": true,
                  "sentAs": "Key"
                },
                "VersionId": {
                  "sentAs": "VersionId"
                },
                "IsLatest": {
                  "sentAs": "IsLatest"
                },
                "LastModified": {
                  "sentAs": "LastModified"
                },
                "ETag": {
                  "sentAs": "ETag"
                },
                "Size": {
                  "sentAs": "Size"
                },
                "Type": {
                  "sentAs": "Type"
                },
                "Owner": owner,
                "StorageClass": {
                  "sentAs": "StorageClass"
                }
              }
            }
          },
          "DeleteMarkers": {
            "type": "array",
            "location": "xml",
            "sentAs": "DeleteMarker",
            "items": {
              "type": "object",
              "parameters": {
                "Key": {
                  "decode": true,
                  "sentAs": "Key"
                },
                "VersionId": {
                  "sentAs": "VersionId"
                },
                "IsLatest": {
                  "sentAs": "IsLatest"
                },
                "LastModified": {
                  "sentAs": "LastModified"
                },
                "Owner": owner
              }
            }
          },
          "CommonPrefixes": commonPrefixes
        }
      },
      "GetBucketLocation": {
        "httpMethod": "GET",
        "urlPath": "location",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketLocationOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "CreateBucketConfiguration"
        },
        "parameters": {
          "Location": {
            "location": "xml",
            "sentAs": "LocationConstraint"
          }
        }
      },
      "GetBucketStorageInfo": {
        "httpMethod": "GET",
        "urlPath": "storageinfo",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketStorageInfoOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "GetBucketStorageInfoResult"
        },
        "parameters": {
          "Size": {
            "location": "xml",
            "sentAs": "Size"
          },
          "ObjectNumber": {
            "location": "xml",
            "sentAs": "ObjectNumber"
          }
        }
      },
      "SetBucketQuota": {
        "httpMethod": "PUT",
        "urlPath": "quota",
        "data": {
          "xmlRoot": "Quota"
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "StorageQuota": {
            "required": true,
            "location": "xml",
            "sentAs": "StorageQuota"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketQuota": {
        "httpMethod": "GET",
        "urlPath": "quota",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketQuotaOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "Quota"
        },
        "parameters": {
          "StorageQuota": {
            "location": "xml",
            "sentAs": "StorageQuota"
          }
        }
      },
      "SetBucketAcl": {
        "httpMethod": "PUT",
        "urlPath": "acl",
        "data": {
          "xmlRoot": "AccessControlPolicy"
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "ACL": {
            "location": "header",
            "sentAs": "acl",
            "withPrefix": true,
            "type": "adapter"
          },
          "Owner": owner,
          "Grants": grants,
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketAcl": {
        "httpMethod": "GET",
        "urlPath": "acl",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketAclOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "AccessControlPolicy"
        },
        "parameters": {
          "Owner": owner,
          "Grants": grants
        }
      },
      "SetBucketLoggingConfiguration": {
        "httpMethod": "PUT",
        "urlPath": "logging",
        "data": {
          "xmlRoot": "BucketLoggingStatus",
          "xmlAllowEmpty": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "LoggingEnabled": loggingEnabled,
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketLoggingConfiguration": {
        "httpMethod": "GET",
        "urlPath": "logging",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketLoggingConfigurationOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "BucketLoggingStatus"
        },
        "parameters": {
          "LoggingEnabled": loggingEnabled
        }
      },
      "SetBucketPolicy": {
        "httpMethod": "PUT",
        "urlPath": "policy",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Policy": {
            "required": true,
            "location": "body"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketPolicy": {
        "httpMethod": "GET",
        "urlPath": "policy",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketPolicyOutput": {
        "data": {
          "type": "body"
        },
        "parameters": {
          "Policy": {
            "location": "body"
          }
        }
      },
      "DeleteBucketPolicy": {
        "httpMethod": "DELETE",
        "urlPath": "policy",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "SetBucketLifecycleConfiguration": {
        "httpMethod": "PUT",
        "urlPath": "lifecycle",
        "data": {
          "xmlRoot": "LifecycleConfiguration",
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Rules": rules,
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketLifecycleConfiguration": {
        "httpMethod": "GET",
        "urlPath": "lifecycle",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketLifecycleConfigurationOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "LifecycleConfiguration"
        },
        "parameters": {
          "Rules": rules
        }
      },
      "DeleteBucketLifecycleConfiguration": {
        "httpMethod": "DELETE",
        "urlPath": "lifecycle",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "SetBucketWebsiteConfiguration": {
        "httpMethod": "PUT",
        "urlPath": "website",
        "data": {
          "xmlRoot": "WebsiteConfiguration"
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RedirectAllRequestsTo": redirectAllRequestsTo,
          "IndexDocument": indexDocument,
          "ErrorDocument": errorDocument,
          "RoutingRules": routingRules,
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketWebsiteConfiguration": {
        "httpMethod": "GET",
        "urlPath": "website",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketWebsiteConfigurationOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "WebsiteConfiguration"
        },
        "parameters": {
          "RedirectAllRequestsTo": redirectAllRequestsTo,
          "IndexDocument": indexDocument,
          "ErrorDocument": errorDocument,
          "RoutingRules": routingRules
        }
      },
      "DeleteBucketWebsiteConfiguration": {
        "httpMethod": "DELETE",
        "urlPath": "website",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "SetBucketVersioningConfiguration": {
        "httpMethod": "PUT",
        "urlPath": "versioning",
        "data": {
          "xmlRoot": "VersioningConfiguration"
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "VersionStatus": {
            "required": true,
            "location": "xml",
            "sentAs": "Status"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketVersioningConfiguration": {
        "httpMethod": "GET",
        "urlPath": "versioning",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketVersioningConfigurationOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "VersioningConfiguration"
        },
        "parameters": {
          "VersionStatus": {
            "location": "xml",
            "sentAs": "Status"
          }
        }
      },
      "SetBucketCors": {
        "httpMethod": "PUT",
        "urlPath": "cors",
        "data": {
          "xmlRoot": "CORSConfiguration",
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "CorsRules": corsRule,
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketCors": {
        "httpMethod": "GET",
        "urlPath": "cors",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketCorsOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "CORSConfiguration"
        },
        "parameters": {
          "CorsRules": corsRule
        }
      },
      "DeleteBucketCors": {
        "httpMethod": "DELETE",
        "urlPath": "cors",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "SetBucketNotification": {
        "httpMethod": "PUT",
        "urlPath": "notification",
        "data": {
          "xmlRoot": "NotificationConfiguration",
          "xmlAllowEmpty": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "TopicConfigurations": topicConfiguration,
          "FunctionGraphConfigurations": functionGraphConfiguration,
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketNotification": {
        "httpMethod": "GET",
        "urlPath": "notification",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketNotificationOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "NotificationConfiguration"
        },
        "parameters": {
          "TopicConfigurations": topicConfiguration,
          "FunctionGraphConfigurations": functionGraphConfiguration
        }
      },
      "OptionsBucket": {
        "httpMethod": "OPTIONS",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Origin": {
            "required": true,
            "location": "header",
            "sentAs": "Origin"
          },
          "AccessControlRequestMethods": {
            "required": true,
            "type": "array",
            "location": "header",
            "sentAs": "Access-Control-Request-Method",
            "items": {
              "type": "string"
            }
          },
          "AccessControlRequestHeaders": {
            "type": "array",
            "location": "header",
            "sentAs": "Access-Control-Request-Headers",
            "items": {
              "type": "string"
            }
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "OptionsBucketOutput": {
        "parameters": {
          "AllowOrigin": {
            "location": "header",
            "sentAs": "access-control-allow-origin"
          },
          "AllowHeader": {
            "location": "header",
            "sentAs": "access-control-allow-headers"
          },
          "AllowMethod": {
            "location": "header",
            "sentAs": "access-control-allow-methods"
          },
          "ExposeHeader": {
            "location": "header",
            "sentAs": "access-control-expose-headers"
          },
          "MaxAgeSeconds": {
            "location": "header",
            "sentAs": "access-control-max-age"
          }
        }
      },
      "SetBucketTagging": {
        "httpMethod": "PUT",
        "urlPath": "tagging",
        "data": {
          "xmlRoot": "Tagging",
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Tags": tagSet,
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketTagging": {
        "httpMethod": "GET",
        "urlPath": "tagging",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketTaggingOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "Tagging"
        },
        "parameters": {
          "Tags": tagSet
        }
      },
      "DeleteBucketTagging": {
        "httpMethod": "DELETE",
        "urlPath": "tagging",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "SetBucketStoragePolicy": {
        "httpMethod": "PUT",
        "urlPath": "storagePolicy",
        "data": {
          "xmlRoot": "StoragePolicy"
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "StorageClass": {
            "required": true,
            "location": "xml",
            "type": "adapter",
            "sentAs": "DefaultStorageClass"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketStoragePolicy": {
        "httpMethod": "GET",
        "urlPath": "storagePolicy",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketStoragePolicyOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "StoragePolicy"
        },
        "parameters": {
          "StorageClass": {
            "location": "xml",
            "type": "string",
            "sentAs": "DefaultStorageClass"
          }
        }
      },
      "SetBucketReplication": {
        "httpMethod": "PUT",
        "urlPath": "replication",
        "data": {
          "xmlRoot": "ReplicationConfiguration",
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Agency": {
            "location": "xml",
            "sentAs": "Agency"
          },
          "Rules": replicationRules,
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketReplication": {
        "httpMethod": "GET",
        "urlPath": "replication",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketReplicationOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ReplicationConfiguration"
        },
        "parameters": {
          "Agency": {
            "location": "xml",
            "sentAs": "Agency"
          },
          "Rules": replicationRules
        }
      },
      "DeleteBucketReplication": {
        "httpMethod": "DELETE",
        "urlPath": "replication",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketRequesterPayment": {
        "httpMethod": "GET",
        "urlPath": "requestPayment",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketRequesterPaymentOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "RequestPaymentConfiguration"
        },
        "parameters": {
          "Payer": {
            "location": "xml",
            "sentAs": "Payer"
          }
        }
      },
      "SetBucketRequesterPayment": {
        "httpMethod": "PUT",
        "urlPath": "requestPayment",
        "data": {
          "xmlRoot": "RequestPaymentConfiguration"
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Payer": {
            "location": "xml",
            "sentAs": "Payer"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "SetBucketRequesterPaymentOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "RequestPaymentConfiguration"
        },
        "parameters": {
          "Payer": {
            "location": "xml",
            "sentAs": "Payer"
          }
        }
      },
      "PutObject": {
        "httpMethod": "PUT",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "ContentMD5": {
            "location": "header",
            "sentAs": "Content-MD5"
          },
          "ContentSHA256": {
            "location": "header",
            "sentAs": "content-sha256",
            "withPrefix": true
          },
          "ContentType": {
            "location": "header",
            "sentAs": "Content-Type"
          },
          "Offset": {
            "type": "plain"
          },
          "ProgressCallback": {
            "type": "plain"
          },
          "ContentLength": {
            "location": "header",
            "sentAs": "Content-Length",
            "type": "plain"
          },
          "ACL": {
            "location": "header",
            "sentAs": "acl",
            "withPrefix": true,
            "type": "adapter"
          },
          "GrantRead": {
            "location": "header",
            "sentAs": "grant-read",
            "withPrefix": true
          },
          "GrantReadAcp": {
            "location": "header",
            "sentAs": "grant-read-acp",
            "withPrefix": true
          },
          "GrantWriteAcp": {
            "location": "header",
            "sentAs": "grant-write-acp",
            "withPrefix": true
          },
          "GrantFullControl": {
            "location": "header",
            "sentAs": "grant-full-control",
            "withPrefix": true
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true,
            "type": "adapter"
          },
          "Metadata": {
            "type": "object",
            "location": "header",
            "sentAs": "meta-",
            "withPrefix": true
          },
          "CacheControl": {
            "location": "header",
            "sentAs": "Cache-Control"
          },
          "ContentDisposition": {
            "location": "header",
            "sentAs": "Content-Disposition",
            "encodingSafe": ' ;/?:@&=+$,"'
          },
          "ContentLanguage": {
            "location": "header",
            "sentAs": "Content-Language"
          },
          "ContentEncoding": {
            "location": "header",
            "sentAs": "Content-Encoding"
          },
          "WebsiteRedirectLocation": {
            "location": "header",
            "sentAs": "website-redirect-location",
            "withPrefix": true
          },
          "Tags": {
            "location": "header",
            "sentAs": "tagging",
            "withPrefix": true
          },
          "Expires": {
            "location": "header",
            "sentAs": "x-obs-expires",
            "type": "number"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true,
            "type": "adapter"
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-aws-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKey": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key",
            "type": "password",
            "withPrefix": true
          },
          "Body": {
            "location": "body"
          },
          "SourceFile": {
            "type": "srcFile"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "PutObjectOutput": {
        "parameters": {
          "ETag": {
            "location": "header",
            "sentAs": "etag"
          },
          "VersionId": {
            "location": "header",
            "sentAs": "version-id",
            "withPrefix": true
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-aws-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKeyMd5": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key-MD5",
            "withPrefix": true
          }
        }
      },
      "RenameObject": {
        "httpMethod": "POST",
        "urlPath": "rename",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "Name": {
            "required": true,
            "location": "urlPath",
            "sentAs": "name"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "ModifyObject": {
        "httpMethod": "PUT",
        "urlPath": "modify",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "Position": {
            "location": "urlPath",
            "sentAs": "position",
            "type": "number"
          },
          "ContentMD5": {
            "location": "header",
            "sentAs": "Content-MD5"
          },
          "ContentType": {
            "location": "header",
            "sentAs": "Content-Type"
          },
          "Offset": {
            "type": "plain"
          },
          "ProgressCallback": {
            "type": "plain"
          },
          "ContentLength": {
            "location": "header",
            "sentAs": "Content-Length",
            "type": "plain"
          },
          "ACL": {
            "location": "header",
            "sentAs": "acl",
            "withPrefix": true,
            "type": "adapter"
          },
          "GrantRead": {
            "location": "header",
            "sentAs": "grant-read",
            "withPrefix": true
          },
          "GrantReadAcp": {
            "location": "header",
            "sentAs": "grant-read-acp",
            "withPrefix": true
          },
          "GrantWriteAcp": {
            "location": "header",
            "sentAs": "grant-write-acp",
            "withPrefix": true
          },
          "GrantFullControl": {
            "location": "header",
            "sentAs": "grant-full-control",
            "withPrefix": true
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true,
            "type": "adapter"
          },
          "Metadata": {
            "type": "object",
            "location": "header",
            "sentAs": "meta-",
            "withPrefix": true
          },
          "WebsiteRedirectLocation": {
            "location": "header",
            "sentAs": "website-redirect-location",
            "withPrefix": true
          },
          "Expires": {
            "location": "header",
            "sentAs": "expires",
            "type": "number",
            "withPrefix": true
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true,
            "type": "adapter"
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKey": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key",
            "type": "password",
            "withPrefix": true
          },
          "Body": {
            "location": "body"
          },
          "SourceFile": {
            "type": "srcFile"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "ModifyObjectOutput": {
        "parameters": {
          "ETag": {
            "location": "header",
            "sentAs": "etag"
          },
          "VersionId": {
            "location": "header",
            "sentAs": "version-id",
            "withPrefix": true
          },
          "VersionIdObs": {
            "location": "header",
            "sentAs": "x-obs-version-id"
          },
          "VersionIdV2": {
            "location": "header",
            "sentAs": "x-amz-version-id"
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true
          },
          "StorageClassObs": {
            "location": "header",
            "sentAs": "x-obs-storage-class"
          },
          "StorageClassV2": {
            "location": "header",
            "sentAs": "x-amz-storage-class"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true
          },
          "SseKmsObs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption"
          },
          "SseKmsV2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption"
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseKmsKeyObs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption-kms-key-id"
          },
          "SseKmsKeyV2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption-kms-key-id"
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCObs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption-customer-algorithm"
          },
          "SseCV2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption-customer-algorithm"
          },
          "SseCKeyMd5": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key-MD5",
            "withPrefix": true
          },
          "SseCKeyMd5Obs": {
            "location": "header",
            "sentAs": "x-obs-server-side-encryption-customer-key-MD5"
          },
          "SseCKeyMd5V2": {
            "location": "header",
            "sentAs": "x-amz-server-side-encryption-customer-key-MD5"
          }
        }
      },
      "AppendObject": {
        "httpMethod": "POST",
        "urlPath": "append",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "Position": {
            "location": "urlPath",
            "sentAs": "position",
            "type": "number"
          },
          "ContentMD5": {
            "location": "header",
            "sentAs": "Content-MD5"
          },
          "Offset": {
            "type": "plain"
          },
          "ProgressCallback": {
            "type": "plain"
          },
          "ContentType": {
            "location": "header",
            "sentAs": "Content-Type"
          },
          "ContentLength": {
            "location": "header",
            "sentAs": "Content-Length",
            "type": "plain"
          },
          "ACL": {
            "location": "header",
            "sentAs": "acl",
            "withPrefix": true,
            "type": "adapter"
          },
          "GrantRead": {
            "location": "header",
            "sentAs": "grant-read",
            "withPrefix": true
          },
          "GrantReadAcp": {
            "location": "header",
            "sentAs": "grant-read-acp",
            "withPrefix": true
          },
          "GrantWriteAcp": {
            "location": "header",
            "sentAs": "grant-write-acp",
            "withPrefix": true
          },
          "GrantFullControl": {
            "location": "header",
            "sentAs": "grant-full-control",
            "withPrefix": true
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true,
            "type": "adapter"
          },
          "Metadata": {
            "type": "object",
            "location": "header",
            "sentAs": "meta-",
            "withPrefix": true
          },
          "WebsiteRedirectLocation": {
            "location": "header",
            "sentAs": "website-redirect-location",
            "withPrefix": true
          },
          "Tags": {
            "location": "header",
            "sentAs": "tagging",
            "withPrefix": true
          },
          "Expires": {
            "location": "header",
            "sentAs": "x-obs-expires",
            "type": "number"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true,
            "type": "adapter"
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKey": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key",
            "type": "password",
            "withPrefix": true
          },
          "Body": {
            "location": "body"
          },
          "SourceFile": {
            "type": "srcFile"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "AppendObjectOutput": {
        "parameters": {
          "ETag": {
            "location": "header",
            "sentAs": "etag"
          },
          "NextPosition": {
            "location": "header",
            "sentAs": "x-obs-next-append-position"
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKeyMd5": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key-MD5",
            "withPrefix": true
          }
        }
      },
      "GetObject": {
        "httpMethod": "GET",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "AccessKeyId": {
            "location": "urlPath"
          },
          "Signature": {
            "location": "urlPath"
          },
          "Policy": {
            "location": "urlPath"
          },
          "SecurityToken": {
            "location": "urlPath",
            "sentAs": "x-amz-security-token"
          },
          "ResponseCacheControl": {
            "location": "urlPath",
            "sentAs": "response-cache-control"
          },
          "ResponseContentDisposition": {
            "location": "urlPath",
            "sentAs": "response-content-disposition"
          },
          "ResponseContentEncoding": {
            "location": "urlPath",
            "sentAs": "response-content-encoding"
          },
          "ResponseContentLanguage": {
            "location": "urlPath",
            "sentAs": "response-content-language"
          },
          "ResponseContentType": {
            "location": "urlPath",
            "sentAs": "response-content-type"
          },
          "ResponseExpires": {
            "location": "urlPath",
            "sentAs": "response-expires"
          },
          "VersionId": {
            "location": "urlPath",
            "sentAs": "versionId"
          },
          "ImageProcess": {
            "location": "urlPath",
            "sentAs": "x-image-process"
          },
          "IfMatch": {
            "location": "header",
            "sentAs": "If-Match"
          },
          "IfModifiedSince": {
            "location": "header",
            "sentAs": "If-Modified-Since"
          },
          "IfNoneMatch": {
            "location": "header",
            "sentAs": "If-None-Match"
          },
          "IfUnmodifiedSince": {
            "location": "header",
            "sentAs": "If-Unmodified-Since"
          },
          "Range": {
            "location": "header",
            "sentAs": "Range"
          },
          "Origin": {
            "location": "header",
            "sentAs": "Origin"
          },
          "RequestHeader": {
            "location": "header",
            "sentAs": "Access-Control-Request-Headers"
          },
          "SaveAsFile": {
            "type": "dstFile"
          },
          "SaveAsStream": {
            "type": "plain"
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKey": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key",
            "type": "password",
            "withPrefix": true
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          },
          "ProgressCallback": {
            "type": "plain"
          }
        }
      },
      "GetObjectOutput": {
        "data": {
          "type": "body"
        },
        "parameters": {
          "Content": {
            "location": "body"
          },
          "Expiration": {
            "location": "header",
            "sentAs": "expiration",
            "withPrefix": true
          },
          "ETag": {
            "location": "header",
            "sentAs": "etag"
          },
          "CacheControl": {
            "location": "header",
            "sentAs": "Cache-Control"
          },
          "ContentDisposition": {
            "location": "header",
            "sentAs": "Content-Disposition"
          },
          "ContentEncoding": {
            "location": "header",
            "sentAs": "Content-Encoding"
          },
          "ContentLanguage": {
            "location": "header",
            "sentAs": "Content-Language"
          },
          "ContentType": {
            "location": "header",
            "sentAs": "Content-Type"
          },
          "Expires": {
            "location": "header",
            "sentAs": "Expires"
          },
          "VersionId": {
            "location": "header",
            "sentAs": "version-id",
            "withPrefix": true
          },
          "ContentLength": {
            "location": "header",
            "sentAs": "Content-Length"
          },
          "DeleteMarker": {
            "location": "header",
            "sentAs": "delete-marker",
            "withPrefix": true
          },
          "LastModified": {
            "location": "header",
            "sentAs": "Last-Modified"
          },
          "WebsiteRedirectLocation": {
            "location": "header",
            "sentAs": "website-redirect-location",
            "withPrefix": true
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true
          },
          "Restore": {
            "location": "header",
            "sentAs": "restore",
            "withPrefix": true
          },
          "AllowOrigin": {
            "location": "header",
            "sentAs": "access-control-allow-origin"
          },
          "MaxAgeSeconds": {
            "location": "header",
            "sentAs": "access-control-max-age"
          },
          "ExposeHeader": {
            "location": "header",
            "sentAs": "access-control-expose-headers"
          },
          "AllowMethod": {
            "location": "header",
            "sentAs": "access-control-allow-methods"
          },
          "AllowHeader": {
            "location": "header",
            "sentAs": "access-control-allow-headers"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-aws-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKeyMd5": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key-MD5",
            "withPrefix": true
          },
          "Metadata": {
            "location": "header",
            "type": "object",
            "sentAs": "meta-",
            "withPrefix": true
          }
        }
      },
      "CopyObject": {
        "httpMethod": "PUT",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "ACL": {
            "location": "header",
            "sentAs": "acl",
            "withPrefix": true,
            "type": "adapter"
          },
          "GrantRead": {
            "location": "header",
            "sentAs": "grant-read",
            "withPrefix": true
          },
          "GrantReadAcp": {
            "location": "header",
            "sentAs": "grant-read-acp",
            "withPrefix": true
          },
          "GrantWriteAcp": {
            "location": "header",
            "sentAs": "grant-write-acp",
            "withPrefix": true
          },
          "GrantFullControl": {
            "location": "header",
            "sentAs": "grant-full-control",
            "withPrefix": true
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true,
            "type": "adapter"
          },
          "CopySource": {
            "required": true,
            "location": "header",
            "sentAs": "copy-source",
            "withPrefix": true,
            "skipEncoding": true
          },
          "CopySourceIfMatch": {
            "location": "header",
            "sentAs": "copy-source-if-match",
            "withPrefix": true
          },
          "CopySourceIfModifiedSince": {
            "location": "header",
            "sentAs": "copy-source-if-modified-since",
            "withPrefix": true
          },
          "CopySourceIfNoneMatch": {
            "location": "header",
            "sentAs": "copy-source-if-none-match",
            "withPrefix": true
          },
          "CopySourceIfUnmodifiedSince": {
            "location": "header",
            "sentAs": "copy-source-if-unmodified-since",
            "withPrefix": true
          },
          "ContentType": {
            "location": "header",
            "sentAs": "Content-Type"
          },
          "ContentEncoding": {
            "location": "header",
            "sentAs": "content-encoding"
          },
          "ContentLanguage": {
            "location": "header",
            "sentAs": "content-language"
          },
          "ContentDisposition": {
            "location": "header",
            "sentAs": "content-disposition"
          },
          "CacheControl": {
            "location": "header",
            "sentAs": "cache-control"
          },
          "TagDirective": {
            "location": "header",
            "sentAs": "tagging-directive",
            "withPrefix": true
          },
          "Tags": {
            "location": "header",
            "sentAs": "tagging",
            "withPrefix": true
          },
          "Expires": {
            "location": "header",
            "sentAs": "expires"
          },
          "Metadata": {
            "type": "object",
            "location": "header",
            "sentAs": "meta-",
            "withPrefix": true
          },
          "MetadataDirective": {
            "location": "header",
            "sentAs": "metadata-directive",
            "withPrefix": true
          },
          "WebsiteRedirectLocation": {
            "location": "header",
            "sentAs": "website-redirect-location",
            "withPrefix": true
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true,
            "type": "adapter"
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-aws-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKey": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key",
            "type": "password",
            "withPrefix": true
          },
          "CopySourceSseC": {
            "location": "header",
            "sentAs": "copy-source-server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "CopySourceSseCKey": {
            "location": "header",
            "sentAs": "copy-source-server-side-encryption-customer-key",
            "type": "password",
            "withPrefix": true
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "CopyObjectOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "CopyObjectResult"
        },
        "parameters": {
          "VersionId": {
            "location": "header",
            "sentAs": "version-id",
            "withPrefix": true
          },
          "CopySourceVersionId": {
            "location": "header",
            "sentAs": "copy-source-version-id",
            "withPrefix": true
          },
          "ETag": {
            "location": "xml",
            "sentAs": "ETag"
          },
          "LastModified": {
            "location": "xml",
            "sentAs": "LastModified"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-aws-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKeyMd5": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key-MD5",
            "withPrefix": true
          }
        }
      },
      "RestoreObject": {
        "httpMethod": "POST",
        "urlPath": "restore",
        "data": {
          "xmlRoot": "RestoreRequest",
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "VersionId": {
            "location": "urlPath",
            "sentAs": "versionId"
          },
          "Days": {
            "location": "xml",
            "sentAs": "Days"
          },
          "Tier": {
            "wrapper": "GlacierJobParameters",
            "location": "xml",
            "sentAs": "Tier"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetObjectMetadata": {
        "httpMethod": "HEAD",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "VersionId": {
            "location": "urlPath",
            "sentAs": "versionId"
          },
          "Origin": {
            "location": "header",
            "sentAs": "Origin"
          },
          "RequestHeader": {
            "location": "header",
            "sentAs": "Access-Control-Request-Headers"
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKey": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key",
            "type": "password",
            "withPrefix": true
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetObjectMetadataOutput": {
        "parameters": {
          "Expiration": {
            "location": "header",
            "sentAs": "expiration",
            "withPrefix": true
          },
          "LastModified": {
            "location": "header",
            "sentAs": "Last-Modified"
          },
          "ContentLength": {
            "location": "header",
            "sentAs": "Content-Length"
          },
          "ContentType": {
            "location": "header",
            "sentAs": "Content-Type"
          },
          "CacheControl": {
            "location": "header",
            "sentAs": "Cache-Control"
          },
          "ContentDisposition": {
            "location": "header",
            "sentAs": "Content-Disposition"
          },
          "ContentLanguage": {
            "location": "header",
            "sentAs": "Content-Language"
          },
          "ContentEncoding": {
            "location": "header",
            "sentAs": "Content-Encoding"
          },
          "TaggingCount": {
            "location": "header",
            "sentAs": "tagging-count",
            "withPrefix": true
          },
          "Expires": {
            "location": "header",
            "sentAs": "Expires"
          },
          "ETag": {
            "location": "header",
            "sentAs": "etag"
          },
          "VersionId": {
            "location": "header",
            "sentAs": "version-id",
            "withPrefix": true
          },
          "WebsiteRedirectLocation": {
            "location": "header",
            "sentAs": "website-redirect-location",
            "withPrefix": true
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true
          },
          "Restore": {
            "location": "header",
            "sentAs": "restore",
            "withPrefix": true
          },
          "ObjectType": {
            "location": "header",
            "sentAs": "x-obs-object-type"
          },
          "NextPosition": {
            "location": "header",
            "sentAs": "x-obs-next-append-position"
          },
          "AllowOrigin": {
            "location": "header",
            "sentAs": "access-control-allow-origin"
          },
          "MaxAgeSeconds": {
            "location": "header",
            "sentAs": "access-control-max-age"
          },
          "ExposeHeader": {
            "location": "header",
            "sentAs": "access-control-expose-headers"
          },
          "AllowMethod": {
            "location": "header",
            "sentAs": "access-control-allow-methods"
          },
          "AllowHeader": {
            "location": "header",
            "sentAs": "access-control-allow-headers"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-aws-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKeyMd5": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key-MD5",
            "withPrefix": true
          },
          "Metadata": {
            "location": "header",
            "type": "object",
            "sentAs": "meta-",
            "withPrefix": true
          }
        }
      },
      "SetObjectMetadata": {
        "httpMethod": "PUT",
        "urlPath": "metadata",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "VersionId": {
            "location": "urlPath",
            "sentAs": "versionId"
          },
          "Origin": {
            "location": "header",
            "sentAs": "Origin"
          },
          "RequestHeader": {
            "location": "header",
            "sentAs": "Access-Control-Request-Headers"
          },
          "CacheControl": {
            "location": "header",
            "sentAs": "Cache-Control"
          },
          "ContentDisposition": {
            "location": "header",
            "sentAs": "Content-Disposition",
            "encodingSafe": ' ;/?:@&=+$,"'
          },
          "ContentLanguage": {
            "location": "header",
            "sentAs": "Content-Language"
          },
          "ContentEncoding": {
            "location": "header",
            "sentAs": "Content-Encoding"
          },
          "ContentType": {
            "location": "header",
            "sentAs": "Content-Type"
          },
          "Tags": {
            "location": "header",
            "sentAs": "tagging",
            "withPrefix": true
          },
          "Expires": {
            "location": "header",
            "sentAs": "Expires"
          },
          "Metadata": {
            "type": "object",
            "location": "header",
            "sentAs": "meta-",
            "withPrefix": true
          },
          "MetadataDirective": {
            "location": "header",
            "sentAs": "metadata-directive",
            "withPrefix": true
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true,
            "type": "adapter"
          },
          "WebsiteRedirectLocation": {
            "location": "header",
            "sentAs": "website-redirect-location",
            "withPrefix": true
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "SetObjectMetadataOutput": {
        "parameters": {
          "Expires": {
            "location": "header",
            "sentAs": "Expires"
          },
          "ContentEncoding": {
            "location": "header",
            "sentAs": "Content-Encoding"
          },
          "ContentType": {
            "location": "header",
            "sentAs": "Content-Type"
          },
          "ContentLanguage": {
            "location": "header",
            "sentAs": "Content-Language"
          },
          "CacheControl": {
            "location": "header",
            "sentAs": "Cache-Control"
          },
          "ContentDisposition": {
            "location": "header",
            "sentAs": "Content-Disposition"
          },
          "WebsiteRedirectLocation": {
            "location": "header",
            "sentAs": "website-redirect-location",
            "withPrefix": true
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true
          },
          "Metadata": {
            "location": "header",
            "type": "object",
            "sentAs": "meta-",
            "withPrefix": true
          },
          "MetadataDirective": {
            "location": "header",
            "sentAs": "metadata-directive",
            "withPrefix": true
          }
        }
      },
      "SetObjectAcl": {
        "httpMethod": "PUT",
        "urlPath": "acl",
        "data": {
          "xmlRoot": "AccessControlPolicy"
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "VersionId": {
            "location": "urlPath",
            "sentAs": "versionId"
          },
          "ACL": {
            "location": "header",
            "sentAs": "acl",
            "withPrefix": true,
            "type": "adapter"
          },
          "Owner": owner,
          "Grants": grants,
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "SetObjectAclOutput": {
        "parameters": {
          "VersionId": {
            "location": "header",
            "sentAs": "version-id",
            "withPrefix": true
          }
        }
      },
      "GetObjectAcl": {
        "httpMethod": "GET",
        "urlPath": "acl",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "VersionId": {
            "location": "urlPath",
            "sentAs": "versionId"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetObjectAclOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "AccessControlPolicy"
        },
        "parameters": {
          "VersionId": {
            "location": "header",
            "sentAs": "version-id",
            "withPrefix": true
          },
          "Owner": owner,
          "Grants": grants
        }
      },
      "SetObjectTagging": {
        "httpMethod": "PUT",
        "urlPath": "tagging",
        "data": {
          "xmlRoot": "Tagging",
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "VersionId": {
            "location": "urlPath",
            "sentAs": "versionId"
          },
          "Tags": tagSet
        }
      },
      "GetObjectTagging": {
        "httpMethod": "GET",
        "urlPath": "tagging",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "VersionId": {
            "location": "urlPath",
            "sentAs": "versionId"
          }
        }
      },
      "GetObjectTaggingOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "Tagging"
        },
        "parameters": {
          "Tags": tagSet
        }
      },
      "DeleteObjectTagging": {
        "httpMethod": "DELETE",
        "urlPath": "tagging",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "VersionId": {
            "location": "urlPath",
            "sentAs": "versionId"
          }
        }
      },
      "DeleteObject": {
        "httpMethod": "DELETE",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "VersionId": {
            "location": "urlPath",
            "sentAs": "versionId"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "DeleteObjectOutput": {
        "parameters": {
          "VersionId": {
            "location": "header",
            "sentAs": "version-id",
            "withPrefix": true
          },
          "DeleteMarker": {
            "location": "header",
            "sentAs": "delete-marker",
            "withPrefix": true
          }
        }
      },
      "DeleteObjects": {
        "httpMethod": "POST",
        "urlPath": "delete",
        "data": {
          "xmlRoot": "Delete",
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Quiet": {
            "location": "xml",
            "sentAs": "Quiet"
          },
          "EncodingType": {
            "location": "xml",
            "sentAs": "EncodingType"
          },
          "Objects": {
            "required": true,
            "type": "array",
            "location": "xml",
            "sentAs": "Object",
            "items": {
              "type": "object",
              "parameters": {
                "Key": {
                  "sentAs": "Key"
                },
                "VersionId": {
                  "sentAs": "VersionId"
                }
              }
            }
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "DeleteObjectsOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "DeleteResult"
        },
        "parameters": {
          "EncodingType": {
            "location": "xml",
            "sentAs": "EncodingType"
          },
          "Deleteds": {
            "type": "array",
            "location": "xml",
            "sentAs": "Deleted",
            "items": {
              "type": "object",
              "parameters": {
                "Key": {
                  "decode": true,
                  "sentAs": "Key"
                },
                "VersionId": {
                  "sentAs": "VersionId"
                },
                "DeleteMarker": {
                  "sentAs": "DeleteMarker"
                },
                "DeleteMarkerVersionId": {
                  "sentAs": "DeleteMarkerVersionId"
                }
              }
            }
          },
          "Errors": {
            "type": "array",
            "location": "xml",
            "sentAs": "Error",
            "items": {
              "type": "object",
              "parameters": {
                "Key": {
                  "decode": true,
                  "sentAs": "Key"
                },
                "VersionId": {
                  "sentAs": "VersionId"
                },
                "Code": {
                  "sentAs": "Code"
                },
                "Message": {
                  "sentAs": "Message"
                }
              }
            }
          }
        }
      },
      "InitiateMultipartUpload": {
        "httpMethod": "POST",
        "urlPath": "uploads",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "ACL": {
            "location": "header",
            "sentAs": "acl",
            "withPrefix": true,
            "type": "adapter"
          },
          "GrantRead": {
            "location": "header",
            "sentAs": "grant-read",
            "withPrefix": true
          },
          "GrantReadAcp": {
            "location": "header",
            "sentAs": "grant-read-acp",
            "withPrefix": true
          },
          "GrantWriteAcp": {
            "location": "header",
            "sentAs": "grant-write-acp",
            "withPrefix": true
          },
          "GrantFullControl": {
            "location": "header",
            "sentAs": "grant-full-control",
            "withPrefix": true
          },
          "StorageClass": {
            "location": "header",
            "sentAs": "storage-class",
            "withPrefix": true,
            "type": "adapter"
          },
          "Metadata": {
            "type": "object",
            "location": "header",
            "sentAs": "meta-",
            "withPrefix": true
          },
          "CacheControl": {
            "location": "header",
            "sentAs": "Cache-Control"
          },
          "ContentDisposition": {
            "location": "header",
            "sentAs": "Content-Disposition",
            "encodingSafe": ' ;/?:@&=+$,"'
          },
          "ContentLanguage": {
            "location": "header",
            "sentAs": "Content-Language"
          },
          "ContentEncoding": {
            "location": "header",
            "sentAs": "Content-Encoding"
          },
          "WebsiteRedirectLocation": {
            "location": "header",
            "sentAs": "website-redirect-location",
            "withPrefix": true
          },
          "Tags": {
            "location": "header",
            "sentAs": "tagging",
            "withPrefix": true
          },
          "Expires": {
            "location": "header",
            "sentAs": "x-obs-expires",
            "type": "number"
          },
          "ContentType": {
            "location": "header",
            "sentAs": "Content-Type"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true,
            "type": "adapter"
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-aws-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKey": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key",
            "type": "password",
            "withPrefix": true
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          },
          "EncodingType": {
            "location": "urlPath",
            "sentAs": "encoding-type"
          }
        }
      },
      "InitiateMultipartUploadOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "InitiateMultipartUploadResult"
        },
        "parameters": {
          "Bucket": {
            "location": "xml",
            "sentAs": "Bucket"
          },
          "Key": {
            "decode": true,
            "location": "xml",
            "sentAs": "Key"
          },
          "UploadId": {
            "location": "xml",
            "sentAs": "UploadId"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-aws-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKeyMd5": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key-MD5",
            "withPrefix": true
          },
          "EncodingType": {
            "location": "xml",
            "sentAs": "EncodingType"
          }
        }
      },
      "ListMultipartUploads": {
        "httpMethod": "GET",
        "urlPath": "uploads",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Delimiter": {
            "location": "urlPath",
            "sentAs": "delimiter"
          },
          "KeyMarker": {
            "location": "urlPath",
            "sentAs": "key-marker"
          },
          "MaxUploads": {
            "type": "number",
            "location": "urlPath",
            "sentAs": "max-uploads"
          },
          "Prefix": {
            "location": "urlPath",
            "sentAs": "prefix"
          },
          "UploadIdMarker": {
            "location": "urlPath",
            "sentAs": "upload-id-marker"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          },
          "EncodingType": {
            "location": "urlPath",
            "sentAs": "encoding-type"
          }
        }
      },
      "ListMultipartUploadsOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ListMultipartUploadsResult"
        },
        "parameters": {
          "Bucket": {
            "location": "xml",
            "sentAs": "Bucket"
          },
          "KeyMarker": {
            "decode": true,
            "location": "xml",
            "sentAs": "KeyMarker"
          },
          "UploadIdMarker": {
            "location": "xml",
            "sentAs": "UploadIdMarker"
          },
          "NextKeyMarker": {
            "decode": true,
            "location": "xml",
            "sentAs": "NextKeyMarker"
          },
          "Prefix": {
            "decode": true,
            "location": "xml",
            "sentAs": "Prefix"
          },
          "Delimiter": {
            "decode": true,
            "location": "xml",
            "sentAs": "Delimiter"
          },
          "NextUploadIdMarker": {
            "location": "xml",
            "sentAs": "NextUploadIdMarker"
          },
          "MaxUploads": {
            "location": "xml",
            "sentAs": "MaxUploads"
          },
          "IsTruncated": {
            "location": "xml",
            "sentAs": "IsTruncated"
          },
          "EncodingType": {
            "location": "xml",
            "sentAs": "EncodingType"
          },
          "Uploads": {
            "type": "array",
            "location": "xml",
            "sentAs": "Upload",
            "items": {
              "type": "object",
              "parameters": {
                "UploadId": {
                  "sentAs": "UploadId"
                },
                "Key": {
                  "decode": true,
                  "sentAs": "Key"
                },
                "Initiated": {
                  "sentAs": "Initiated"
                },
                "StorageClass": {
                  "sentAs": "StorageClass"
                },
                "Owner": owner,
                "Initiator": initiator
              }
            }
          },
          "CommonPrefixes": commonPrefixes
        }
      },
      "UploadPart": {
        "httpMethod": "PUT",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "PartNumber": {
            "required": true,
            "type": "number",
            "location": "urlPath",
            "sentAs": "partNumber"
          },
          "UploadId": {
            "required": true,
            "location": "urlPath",
            "sentAs": "uploadId"
          },
          "ContentMD5": {
            "location": "header",
            "sentAs": "Content-MD5"
          },
          "ContentSHA256": {
            "location": "header",
            "sentAs": "content-sha256",
            "withPrefix": true
          },
          "Body": {
            "location": "body"
          },
          "SourceFile": {
            "type": "srcFile"
          },
          "Offset": {
            "type": "plain"
          },
          "PartSize": {
            "type": "plain"
          },
          "ProgressCallback": {
            "type": "plain"
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKey": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key",
            "type": "password",
            "withPrefix": true
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "UploadPartOutput": {
        "parameters": {
          "ETag": {
            "location": "header",
            "sentAs": "etag"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-aws-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKeyMd5": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key-MD5",
            "withPrefix": true
          }
        }
      },
      "ListParts": {
        "httpMethod": "GET",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "UploadId": {
            "required": true,
            "location": "urlPath",
            "sentAs": "uploadId"
          },
          "MaxParts": {
            "type": "number",
            "location": "urlPath",
            "sentAs": "max-parts"
          },
          "PartNumberMarker": {
            "type": "number",
            "location": "urlPath",
            "sentAs": "part-number-marker"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          },
          "EncodingType": {
            "location": "urlPath",
            "sentAs": "encoding-type"
          }
        }
      },
      "ListPartsOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ListPartsResult"
        },
        "parameters": {
          "Bucket": {
            "location": "xml",
            "sentAs": "Bucket"
          },
          "Key": {
            "decode": true,
            "location": "xml",
            "sentAs": "Key"
          },
          "UploadId": {
            "location": "xml",
            "sentAs": "UploadId"
          },
          "PartNumberMarker": {
            "location": "xml",
            "sentAs": "PartNumberMarker"
          },
          "NextPartNumberMarker": {
            "location": "xml",
            "sentAs": "NextPartNumberMarker"
          },
          "MaxParts": {
            "location": "xml",
            "sentAs": "MaxParts"
          },
          "IsTruncated": {
            "location": "xml",
            "sentAs": "IsTruncated"
          },
          "StorageClass": {
            "location": "xml",
            "sentAs": "StorageClass"
          },
          "EncodingType": {
            "location": "urlPath",
            "sentAs": "EncodingType"
          },
          "Initiator": initiator,
          "Owner": owner,
          "Parts": {
            "type": "array",
            "location": "xml",
            "sentAs": "Part",
            "items": {
              "type": "object",
              "parameters": {
                "PartNumber": {
                  "sentAs": "PartNumber"
                },
                "LastModified": {
                  "sentAs": "LastModified"
                },
                "ETag": {
                  "sentAs": "ETag"
                },
                "Size": {
                  "sentAs": "Size"
                }
              }
            }
          }
        }
      },
      "CopyPart": {
        "httpMethod": "PUT",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "PartNumber": {
            "required": true,
            "location": "urlPath",
            "sentAs": "partNumber",
            "type": "number"
          },
          "UploadId": {
            "required": true,
            "location": "urlPath",
            "sentAs": "uploadId"
          },
          "CopySource": {
            "required": true,
            "location": "header",
            "sentAs": "copy-source",
            "skipEncoding": true,
            "withPrefix": true
          },
          "CopySourceRange": {
            "location": "header",
            "sentAs": "copy-source-range",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKey": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key",
            "type": "password",
            "withPrefix": true
          },
          "CopySourceSseC": {
            "location": "header",
            "sentAs": "copy-source-server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "CopySourceSseCKey": {
            "location": "header",
            "sentAs": "copy-source-server-side-encryption-customer-key",
            "type": "password",
            "withPrefix": true
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "CopyPartOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "CopyPartResult"
        },
        "parameters": {
          "LastModified": {
            "location": "xml",
            "sentAs": "LastModified"
          },
          "ETag": {
            "location": "xml",
            "sentAs": "ETag"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-aws-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKeyMd5": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key-MD5",
            "withPrefix": true
          }
        }
      },
      "AbortMultipartUpload": {
        "httpMethod": "DELETE",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "UploadId": {
            "required": true,
            "location": "urlPath",
            "sentAs": "uploadId"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "CompleteMultipartUpload": {
        "httpMethod": "POST",
        "data": {
          "xmlRoot": "CompleteMultipartUpload"
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "UploadId": {
            "required": true,
            "location": "urlPath",
            "sentAs": "uploadId"
          },
          "EncodingType": {
            "location": "urlPath",
            "sentAs": "encoding-type"
          },
          "Parts": {
            "required": true,
            "type": "array",
            "location": "xml",
            "sentAs": "Part",
            "items": {
              "type": "object",
              "parameters": {
                "PartNumber": {
                  "sentAs": "PartNumber"
                },
                "ETag": {
                  "sentAs": "ETag"
                }
              }
            }
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "CompleteMultipartUploadOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "CompleteMultipartUploadResult"
        },
        "parameters": {
          "VersionId": {
            "location": "header",
            "sentAs": "version-id",
            "withPrefix": true
          },
          "Location": {
            "location": "xml",
            "sentAs": "Location"
          },
          "Bucket": {
            "location": "xml",
            "sentAs": "Bucket"
          },
          "Key": {
            "decode": true,
            "location": "xml",
            "sentAs": "Key"
          },
          "ETag": {
            "location": "xml",
            "sentAs": "ETag"
          },
          "SseKms": {
            "location": "header",
            "sentAs": "server-side-encryption",
            "withPrefix": true
          },
          "SseKmsKey": {
            "location": "header",
            "sentAs": "server-side-encryption-aws-kms-key-id",
            "withPrefix": true
          },
          "SseKmsProjectId": {
            "location": "header",
            "sentAs": "sse-kms-key-project-id",
            "withPrefix": true
          },
          "SseC": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-algorithm",
            "withPrefix": true
          },
          "SseCKeyMd5": {
            "location": "header",
            "sentAs": "server-side-encryption-customer-key-MD5",
            "withPrefix": true
          },
          "EncodingType": {
            "location": "xml",
            "sentAs": "EncodingType"
          }
        }
      },
      "OptionsObject": {
        "httpMethod": "OPTIONS",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "Origin": {
            "required": true,
            "location": "header",
            "sentAs": "Origin"
          },
          "AccessControlRequestMethods": {
            "required": true,
            "type": "array",
            "location": "header",
            "sentAs": "Access-Control-Request-Method",
            "items": {
              "type": "string"
            }
          },
          "AccessControlRequestHeaders": {
            "type": "array",
            "location": "header",
            "sentAs": "Access-Control-Request-Headers",
            "items": {
              "type": "string"
            }
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "OptionsObjectOutput": {
        "parameters": {
          "AllowOrigin": {
            "location": "header",
            "sentAs": "access-control-allow-origin"
          },
          "AllowHeader": {
            "location": "header",
            "sentAs": "access-control-allow-headers"
          },
          "AllowMethod": {
            "location": "header",
            "sentAs": "access-control-allow-methods"
          },
          "ExposeHeader": {
            "location": "header",
            "sentAs": "access-control-expose-headers"
          },
          "MaxAgeSeconds": {
            "location": "header",
            "sentAs": "access-control-max-age"
          }
        }
      },
      "GetBucketDirectColdAccess": {
        "httpMethod": "GET",
        "urlPath": "directcoldaccess",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketDirectColdAccessOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "DirectColdAccessConfiguration"
        },
        "parameters": {
          "Status": {
            "location": "xml",
            "sentAs": "Status"
          }
        }
      },
      "SetBucketDirectColdAccess": {
        "httpMethod": "PUT",
        "urlPath": "directcoldaccess",
        "data": {
          "xmlRoot": "DirectColdAccessConfiguration",
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Status": {
            "required": true,
            "location": "xml",
            "sentAs": "Status"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "SetBucketDirectColdAccessOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "DirectColdAccessConfiguration"
        },
        "parameters": {
          "Status": {
            "location": "xml",
            "sentAs": "Status"
          }
        }
      },
      "DeleteBucketDirectColdAccess": {
        "httpMethod": "DELETE",
        "urlPath": "directcoldaccess",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "DeleteBucketDirectColdAccessOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "DirectColdAccessConfiguration"
        },
        "parameters": {
          "Status": {
            "location": "xml",
            "sentAs": "Status"
          }
        }
      },
      "GetBucketEncryption": {
        "httpMethod": "GET",
        "urlPath": "encryption",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "GetBucketEncryptionOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ServerSideEncryptionConfiguration"
        },
        "parameters": {
          "Rule": {
            "type": "object",
            "location": "xml",
            "sentAs": "Rule",
            "parameters": {
              "ApplyServerSideEncryptionByDefault": {
                "type": "object",
                "sentAs": "ApplyServerSideEncryptionByDefault",
                "parameters": {
                  "SSEAlgorithm": {
                    "sentAs": "SSEAlgorithm"
                  },
                  "KMSMasterKeyID": {
                    "sentAs": "KMSMasterKeyID"
                  }
                }
              }
            }
          }
        }
      },
      "SetBucketEncryption": {
        "httpMethod": "PUT",
        "urlPath": "encryption",
        "data": {
          "xmlRoot": "ServerSideEncryptionConfiguration"
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Rule": bucketEncryptionRule,
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "SetBucketEncryptionOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ServerSideEncryptionConfiguration"
        },
        "parameters": {
          "Rule": bucketEncryptionRule
        }
      },
      "DeleteBucketEncryption": {
        "httpMethod": "DELETE",
        "urlPath": "encryption",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "DeleteBucketEncryptionOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ServerSideEncryptionConfiguration"
        },
        "parameters": {
          "Rule": bucketEncryptionRule,
          "RequestPayer": {
            "location": "header",
            "sentAs": "request-payer",
            "withPrefix": true
          }
        }
      },
      "PutBucketPublicAccessBlock": {
        "httpMethod": "PUT",
        "urlPath": "publicAccessBlock",
        "data": {
          "xmlRoot": "PublicAccessBlockConfiguration"
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          ...PublicAccessBlockBody
        }
      },
      "GetBucketPublicAccessBlock": {
        "httpMethod": "GET",
        "urlPath": "publicAccessBlock",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketPublicAccessBlockOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "PublicAccessBlockConfiguration"
        },
        "parameters": {
          ...PublicAccessBlockBody
        }
      },
      "DeleteBucketPublicAccessBlock": {
        "httpMethod": "DELETE",
        "urlPath": "publicAccessBlock",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketPolicyPublicStatus": {
        "httpMethod": "GET",
        "urlPath": "policyStatus",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketPolicyPublicStatusOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "PolicyStatus"
        },
        "parameters": {
          "IsPublic": {
            "location": "xml",
            "sentAs": "IsPublic"
          }
        }
      },
      "GetBucketPublicStatus": {
        "httpMethod": "GET",
        "urlPath": "bucketStatus",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketPublicStatusOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "BucketStatus"
        },
        "parameters": {
          "IsPublic": {
            "location": "xml",
            "sentAs": "IsPublic"
          }
        }
      },
      "SetBucketCustomDomain": {
        "httpMethod": "PUT",
        // 'urlPath' : 'customdomain',
        "data": {
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "DomainName": {
            "required": true,
            "location": "urlPath",
            "sentAs": "customdomain"
          },
          "DomainBody": CustomDomainCertificateConfig
        }
      },
      "GetBucketCustomDomain": {
        "httpMethod": "GET",
        "urlPath": "customdomain",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri",
            "type": "string"
          }
        }
      },
      "GetBucketCustomDomainOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ListBucketCustomDomainsResult"
        },
        "parameters": {
          "Domains": {
            "location": "xml",
            "sentAs": "Domains",
            "type": "array",
            "items": {
              "type": "object",
              "parameters": {
                "DomainName": {
                  "sentAs": "DomainName"
                },
                "Value": {
                  "sentAs": "CreateTime"
                },
                "CertificateId": {
                  "sentAs": "CertificateId"
                }
              }
            }
          }
        }
      },
      "DeleteBucketCustomDomain": {
        "httpMethod": "DELETE",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "DomainName": {
            "required": true,
            "location": "urlPath",
            "sentAs": "customdomain"
          }
        }
      },
      "SetBucketInventory": {
        "httpMethod": "PUT",
        "urlPath": "inventory",
        "data": {
          "xmlRoot": "InventoryConfiguration",
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "InventoryId": {
            "required": true,
            "location": "urlPath",
            "sentAs": "id"
          },
          "Id": {
            "location": "xml",
            "sentAs": "Id"
          },
          "IsEnabled": {
            "location": "xml",
            "sentAs": "IsEnabled"
          },
          "Filter": {
            "type": "object",
            "location": "xml",
            "sentAs": "Filter",
            "parameters": {
              "Prefix": {
                "sentAs": "Prefix"
              }
            }
          },
          "Destination": {
            "type": "object",
            "location": "xml",
            "sentAs": "Destination",
            "parameters": {
              "Format": {
                "sentAs": "Format"
              },
              "Bucket": {
                "sentAs": "Bucket",
                "type": "adapter"
              },
              "Prefix": {
                "sentAs": "Prefix"
              }
            }
          },
          "Schedule": {
            "type": "object",
            "location": "xml",
            "sentAs": "Schedule",
            "parameters": {
              "Frequency": {
                "sentAs": "Frequency"
              }
            }
          },
          "IncludedObjectVersions": {
            "location": "xml",
            "sentAs": "IncludedObjectVersions"
          },
          "OptionalFields": {
            "type": "object",
            "location": "xml",
            "sentAs": "OptionalFields",
            "parameters": {
              "Field": {
                "type": "array",
                "sentAs": "Field",
                "items": {
                  "type": "string"
                }
              }
            }
          }
        }
      },
      "GetBucketInventory": {
        "httpMethod": "GET",
        "urlPath": "inventory",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "InventoryId": {
            "required": true,
            "location": "urlPath",
            "sentAs": "id"
          }
        }
      },
      "GetBucketInventoryOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "InventoryConfiguration"
        },
        "parameters": {
          "Id": {
            "location": "xml",
            "sentAs": "Id"
          },
          "IsEnabled": {
            "location": "xml",
            "sentAs": "IsEnabled"
          },
          "Filter": {
            "type": "object",
            "location": "xml",
            "sentAs": "Filter",
            "parameters": {
              "Prefix": {
                "sentAs": "Prefix"
              }
            }
          },
          "Destination": {
            "type": "object",
            "location": "xml",
            "sentAs": "Destination",
            "parameters": {
              "Format": {
                "sentAs": "Format"
              },
              "Bucket": {
                "sentAs": "Bucket",
                "type": "adapter"
              },
              "Prefix": {
                "sentAs": "Prefix"
              }
            }
          },
          "Schedule": {
            "type": "object",
            "location": "xml",
            "sentAs": "Schedule",
            "parameters": {
              "Frequency": {
                "sentAs": "Frequency"
              }
            }
          },
          "IncludedObjectVersions": {
            "location": "xml",
            "sentAs": "IncludedObjectVersions"
          },
          "OptionalFields": {
            "type": "object",
            "location": "xml",
            "sentAs": "OptionalFields",
            "parameters": {
              "Field": {
                "type": "array",
                "sentAs": "Field",
                "items": {
                  "type": "string"
                }
              }
            }
          }
        }
      },
      "ListBucketInventory": {
        "httpMethod": "GET",
        "urlPath": "inventory",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "ListBucketInventoryOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ListInventoryConfiguration"
        },
        "parameters": {
          "InventoryConfiguration": {
            "type": "array",
            "location": "xml",
            "sentAs": "InventoryConfiguration",
            "items": {
              "type": "object",
              "parameters": {
                "Id": {
                  "location": "xml",
                  "sentAs": "Id"
                },
                "IsEnabled": {
                  "location": "xml",
                  "sentAs": "IsEnabled"
                },
                "Filter": {
                  "type": "object",
                  "location": "xml",
                  "sentAs": "Filter",
                  "parameters": {
                    "Prefix": {
                      "sentAs": "Prefix"
                    }
                  }
                },
                "Destination": {
                  "type": "object",
                  "location": "xml",
                  "sentAs": "Destination",
                  "parameters": {
                    "Format": {
                      "sentAs": "Format"
                    },
                    "Bucket": {
                      "sentAs": "Bucket",
                      "type": "adapter"
                    },
                    "Prefix": {
                      "sentAs": "Prefix"
                    }
                  }
                },
                "Schedule": {
                  "type": "object",
                  "location": "xml",
                  "sentAs": "Schedule",
                  "parameters": {
                    "Frequency": {
                      "sentAs": "Frequency"
                    }
                  }
                },
                "IncludedObjectVersions": {
                  "location": "xml",
                  "sentAs": "IncludedObjectVersions"
                },
                "OptionalFields": {
                  "type": "object",
                  "location": "xml",
                  "sentAs": "OptionalFields",
                  "parameters": {
                    "Field": {
                      "type": "array",
                      "sentAs": "Field",
                      "items": {
                        "type": "string"
                      }
                    }
                  }
                }
              }
            }
          },
          "IsTruncated": {
            "location": "xml",
            "sentAs": "IsTruncated"
          },
          "ContinuationToken": {
            "location": "xml",
            "sentAs": "ContinuationToken"
          },
          "NextContinuationToken": {
            "location": "xml",
            "sentAs": "NextContinuationToken"
          }
        }
      },
      "DeleteBucketInventory": {
        "httpMethod": "DELETE",
        "urlPath": "inventory",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "InventoryId": {
            "required": true,
            "location": "urlPath",
            "sentAs": "id"
          }
        }
      },
      "SetObjectLockConfiguration": {
        "httpMethod": "PUT",
        "urlPath": "object-lock",
        "data": {
          "xmlRoot": "ObjectLockConfiguration",
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "ObjectLockEnabled": {
            "location": "xml",
            "sentAs": "ObjectLockEnabled"
          },
          "Rule": {
            "type": "object",
            "location": "xml",
            "sentAs": "Rule",
            "parameters": {
              "DefaultRetention": {
                "type": "object",
                "sentAs": "DefaultRetention",
                "parameters": {
                  "Mode": {
                    "sentAs": "Mode"
                  },
                  "Days": {
                    "type": "number",
                    "sentAs": "Days"
                  },
                  "Years": {
                    "type": "number",
                    "sentAs": "Years"
                  }
                }
              }
            }
          }
        }
      },
      "GetObjectLockConfiguration": {
        "httpMethod": "GET",
        "urlPath": "object-lock",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetObjectLockConfigurationOutput": {
        "data": {
          "type": "xml",
          "xmlRoot": "ObjectLockConfiguration"
        },
        "parameters": {
          "ObjectLockEnabled": {
            "location": "xml",
            "sentAs": "ObjectLockEnabled"
          },
          "Rule": {
            "type": "object",
            "location": "xml",
            "sentAs": "Rule",
            "parameters": {
              "DefaultRetention": {
                "type": "object",
                "sentAs": "DefaultRetention",
                "parameters": {
                  "Mode": {
                    "sentAs": "Mode"
                  },
                  "Days": {
                    "type": "number",
                    "sentAs": "Days"
                  },
                  "Years": {
                    "type": "number",
                    "sentAs": "Years"
                  }
                }
              }
            }
          }
        }
      },
      "SetObjectRetention": {
        "httpMethod": "PUT",
        "urlPath": "retention",
        "data": {
          "xmlRoot": "Retention",
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "VersionId": {
            "location": "urlPath",
            "sentAs": "versionId"
          },
          "Mode": {
            "location": "xml",
            "sentAs": "Mode"
          },
          "RetainUntilDate": {
            "location": "xml",
            "sentAs": "RetainUntilDate"
          }
        }
      },
      "SetBucketMirrorBackToSource": {
        "httpMethod": "PUT",
        "urlPath": "mirrorBackToSource",
        "data": {
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Rules": {
            "location": "body"
          }
        }
      },
      "GetBucketMirrorBackToSource": {
        "httpMethod": "GET",
        "urlPath": "mirrorBackToSource",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketMirrorBackToSourceOutput": {
        "data": {
          "type": "body"
        },
        "parameters": {
          "Rules": {
            "location": "body"
          }
        }
      },
      "DeleteBucketMirrorBackToSource": {
        "httpMethod": "DELETE",
        "urlPath": "mirrorBackToSource",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "SetBucketCompressPolicy": {
        "httpMethod": "PUT",
        "urlPath": "obscompresspolicy",
        "data": {
          "md5": true
        },
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Rules": {
            "location": "body"
          }
        }
      },
      "GetBucketCompressPolicy": {
        "httpMethod": "GET",
        "urlPath": "obscompresspolicy",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "GetBucketCompressPolicyOutput": {
        "data": {
          "type": "body"
        },
        "parameters": {
          "Rules": {
            "location": "body"
          }
        }
      },
      "DeleteBucketCompressPolicy": {
        "httpMethod": "DELETE",
        "urlPath": "obscompresspolicy",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          }
        }
      },
      "TruncateObject": {
        "httpMethod": "PUT",
        "urlPath": "truncate",
        "parameters": {
          "Bucket": {
            "required": true,
            "location": "uri"
          },
          "Key": {
            "required": true,
            "location": "uri"
          },
          "Length": {
            "required": true,
            "location": "urlPath",
            "sentAs": "length",
            "type": "number"
          }
        }
      }
    };
    module2.exports = operations;
  }
});

// node_modules/esdk-obs-nodejs/lib/enums.js
var require_enums = __commonJS({
  "node_modules/esdk-obs-nodejs/lib/enums.js"(exports2) {
    exports2.AclPrivate = "private";
    exports2.AclPublicRead = "public-read";
    exports2.AclPublicReadWrite = "public-read-write";
    exports2.AclPublicReadDelivered = "public-read-delivered";
    exports2.AclPublicReadWriteDelivered = "public-read-write-delivered";
    exports2.AclAuthenticatedRead = "authenticated-read";
    exports2.AclBucketOwnerRead = "bucket-owner-read";
    exports2.AclBucketOwnerFullControl = "bucket-owner-full-control";
    exports2.AclLogDeliveryWrite = "log-delivery-write";
    exports2.StorageClassStandard = "STANDARD";
    exports2.StorageClassWarm = "WARM";
    exports2.StorageClassCold = "COLD";
    exports2.StorageClassDeepArchive = "DEEP_ARCHIVE";
    exports2.StorageClassIntelligentTiering = "INTELLIGENT_TIERING";
    exports2.PermissionRead = "READ";
    exports2.PermissionWrite = "WRITE";
    exports2.PermissionReadAcp = "READ_ACP";
    exports2.PermissionWriteAcp = "WRITE_ACP";
    exports2.PermissionFullControl = "FULL_CONTROL";
    exports2.GroupAllUsers = "AllUsers";
    exports2.GroupAuthenticatedUsers = "AuthenticatedUsers";
    exports2.GroupLogDelivery = "LogDelivery";
    exports2.RestoreTierExpedited = "Expedited";
    exports2.RestoreTierStandard = "Standard";
    exports2.RestoreTierBulk = "Bulk";
    exports2.GranteeGroup = "Group";
    exports2.GranteeUser = "CanonicalUser";
    exports2.CopyMetadata = "COPY";
    exports2.ReplaceMetadata = "REPLACE";
    exports2.EventObjectCreatedAll = "ObjectCreated:*";
    exports2.EventObjectCreatedPut = "ObjectCreated:Put";
    exports2.EventObjectCreatedPost = "ObjectCreated:Post";
    exports2.EventObjectCreatedCopy = "ObjectCreated:Copy";
    exports2.EventObjectCreatedCompleteMultipartUpload = "ObjectCreated:CompleteMultipartUpload";
    exports2.EventObjectRemovedAll = "ObjectRemoved:*";
    exports2.EventObjectRemovedDelete = "ObjectRemoved:Delete";
    exports2.EventObjectRemovedDeleteMarkerCreated = "ObjectRemoved:DeleteMarkerCreated";
    var KB = 1024;
    var MB = 1024 * KB;
    var GB = 1024 * MB;
    exports2.KB = KB;
    exports2.MB = MB;
    exports2.GB = GB;
    exports2.MAX_UPLOAD_PART_COUNT = 1e4;
    exports2.MAX_UPLOAD_PART_SIZE = 5 * GB;
    exports2.DEFAULT_UPLOAD_PART_SIZE = 5 * MB;
    exports2.MIN_UPLOAD_PART_SIZE = 100 * KB;
    exports2.MAX_DOWNLOAD_PART_SIZE = 5 * GB;
    exports2.DEFAULT_DOWNLOAD_PART_SIZE = 5 * MB;
    exports2.MIN_DOWNLOAD_PART_SIZE = 100 * KB;
    exports2.IAM_DOMAIN_PATH_EXTENSION = "/v3.0/OS-CREDENTIAL/securitytokens";
    exports2.ObjectLockModeCompliance = "COMPLIANCE";
    exports2.ObjectLockModeGovernance = "GOVERNANCE";
    exports2.InventoryFrequencyDaily = "Daily";
    exports2.InventoryFrequencyWeekly = "Weekly";
    exports2.InventoryFormatCSV = "CSV";
    exports2.InventoryFormatParquet = "Parquet";
    exports2.IncludedObjectVersionsAll = "All";
    exports2.IncludedObjectVersionsCurrent = "Current";
    exports2.InventoryFieldSize = "Size";
    exports2.InventoryFieldLastModified = "LastModifiedDate";
    exports2.InventoryFieldStorageClass = "StorageClass";
    exports2.InventoryFieldETag = "ETag";
    exports2.InventoryFieldIsMultipartUploaded = "IsMultipartUploaded";
    exports2.InventoryFieldReplicationStatus = "ReplicationStatus";
    exports2.InventoryFieldEncryptionStatus = "EncryptionStatus";
  }
});

// node_modules/esdk-obs-nodejs/lib/utils.js
var require_utils = __commonJS({
  "node_modules/esdk-obs-nodejs/lib/utils.js"(exports2, module2) {
    var crypto = require("crypto");
    var fs2 = require("fs");
    var events = require("events");
    var httpLib = require("http");
    var httpsLib = require("https");
    var { XMLParser } = require_fxp();
    var urlLib = require("url");
    var pathLib = require("path");
    var streamLib = require("stream");
    var obsModel = require_obsModel();
    var v2Model = require_v2Model();
    var enums = require_enums();
    var options = {
      ignoreAttributes: true,
      parseTagValue: false,
      trimValues: false
    };
    var {
      IAM_DOMAIN_PATH_EXTENSION
    } = enums;
    var parser = new XMLParser(options);
    var DEFAULT_SHADOW_EXPIRES = 15 * 60;
    var UNSIGNED_PAYLOAD = "UNSIGNED-PAYLOAD";
    var OBS_SDK_VERSION = "3.26.10";
    var mimeTypes = {
      "7z": "application/x-7z-compressed",
      "aac": "audio/x-aac",
      "ai": "application/postscript",
      "aif": "audio/x-aiff",
      "asc": "text/plain",
      "asf": "video/x-ms-asf",
      "atom": "application/atom+xml",
      "avi": "video/x-msvideo",
      "bmp": "image/bmp",
      "bz2": "application/x-bzip2",
      "cer": "application/pkix-cert",
      "crl": "application/pkix-crl",
      "crt": "application/x-x509-ca-cert",
      "css": "text/css",
      "csv": "text/csv",
      "cu": "application/cu-seeme",
      "deb": "application/x-debian-package",
      "doc": "application/msword",
      "docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "dvi": "application/x-dvi",
      "eot": "application/vnd.ms-fontobject",
      "eps": "application/postscript",
      "epub": "application/epub+zip",
      "etx": "text/x-setext",
      "flac": "audio/flac",
      "flv": "video/x-flv",
      "gif": "image/gif",
      "gz": "application/gzip",
      "htm": "text/html",
      "html": "text/html",
      "ico": "image/x-icon",
      "ics": "text/calendar",
      "ini": "text/plain",
      "iso": "application/x-iso9660-image",
      "jar": "application/java-archive",
      "jpe": "image/jpeg",
      "jpeg": "image/jpeg",
      "jpg": "image/jpeg",
      "js": "text/javascript",
      "mjs": "text/javascript",
      "json": "application/json",
      "latex": "application/x-latex",
      "log": "text/plain",
      "m4a": "audio/mp4",
      "m4v": "video/mp4",
      "mid": "audio/midi",
      "midi": "audio/midi",
      "mov": "video/quicktime",
      "mp3": "audio/mpeg",
      "mp4": "video/mp4",
      "mp4a": "audio/mp4",
      "mp4v": "video/mp4",
      "mpe": "video/mpeg",
      "mpeg": "video/mpeg",
      "mpg": "video/mpeg",
      "mpg4": "video/mp4",
      "oga": "audio/ogg",
      "ogg": "audio/ogg",
      "ogv": "video/ogg",
      "ogx": "application/ogg",
      "pbm": "image/x-portable-bitmap",
      "pdf": "application/pdf",
      "pgm": "image/x-portable-graymap",
      "png": "image/png",
      "pnm": "image/x-portable-anymap",
      "ppm": "image/x-portable-pixmap",
      "ppt": "application/vnd.ms-powerpoint",
      "pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      "ps": "application/postscript",
      "qt": "video/quicktime",
      "rar": "application/x-rar-compressed",
      "ras": "image/x-cmu-raster",
      "rss": "application/rss+xml",
      "rtf": "application/rtf",
      "sgm": "text/sgml",
      "sgml": "text/sgml",
      "svg": "image/svg+xml",
      "swf": "application/x-shockwave-flash",
      "tar": "application/x-tar",
      "tif": "image/tiff",
      "tiff": "image/tiff",
      "torrent": "application/x-bittorrent",
      "ttf": "application/x-font-ttf",
      "txt": "text/plain",
      "wav": "audio/x-wav",
      "webm": "video/webm",
      "wma": "audio/x-ms-wma",
      "wmv": "video/x-ms-wmv",
      "woff": "application/x-font-woff",
      "wsdl": "application/wsdl+xml",
      "xbm": "image/x-xbitmap",
      "xls": "application/vnd.ms-excel",
      "xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "xml": "application/xml",
      "xpm": "image/x-xpixmap",
      "xwd": "image/x-xwindowdump",
      "yaml": "text/yaml",
      "yml": "text/yaml",
      "zip": "application/zip",
      "wasm": "application/wasm"
    };
    var allowedResourceParameterNames = [
      "acl",
      "backtosource",
      "policy",
      "torrent",
      "logging",
      "location",
      "storageinfo",
      "quota",
      "storageclass",
      "storagepolicy",
      "requestpayment",
      "versions",
      "versioning",
      "versionid",
      "uploads",
      "uploadid",
      "partnumber",
      "website",
      "notification",
      "replication",
      "lifecycle",
      "deletebucket",
      "delete",
      "cors",
      "restore",
      "tagging",
      "append",
      "position",
      "response-content-type",
      "response-content-language",
      "response-expires",
      "response-cache-control",
      "response-content-disposition",
      "response-content-encoding",
      "x-image-process",
      "x-oss-process",
      "x-image-save-object",
      "x-image-save-bucket",
      "encryption",
      "directcoldaccess",
      "rename",
      "name",
      "requestPayment",
      "metadata",
      "modify",
      "attname",
      "truncate",
      "x-obs-security-token",
      // workflow api
      "x-workflow-prefix",
      "x-workflow-start",
      "x-workflow-limit",
      "x-workflow-template-name",
      "x-workflow-graph-name",
      "x-workflow-execution-state",
      "x-workflow-execution-type",
      "x-workflow-next-marker",
      "obsworkflowtriggerpolicy",
      // virtual bucket api
      "obsbucketalias",
      "obsalias",
      "publicaccessblock",
      "bucketstatus",
      "policystatus",
      "customdomain",
      // inventory / worm / mirrorback / decompress sub-resources
      "inventory",
      "object-lock",
      "retention",
      "mirrorbacktosource",
      "obscompresspolicy",
      // truncate / modify sub-resources
      "length",
      "position"
    ];
    var allowedResponseHttpHeaderMetadataNames = [
      "content-type",
      "content-md5",
      "content-length",
      "content-language",
      "expires",
      "origin",
      "cache-control",
      "content-disposition",
      "content-encoding",
      "x-default-storage-class",
      "location",
      "date",
      "etag",
      "host",
      "last-modified",
      "content-range",
      "x-reserved",
      "access-control-allow-origin",
      "access-control-allow-headers",
      "access-control-max-age",
      "access-control-allow-methods",
      "access-control-expose-headers",
      "connection"
    ];
    var commonHeaders = {
      "content-length": "ContentLength",
      "date": "Date",
      "x-reserved": "Reserved"
    };
    var obsAllowedStorageClass = ["STANDARD", "WARM", "COLD", "DEEP_ARCHIVE", "INTELLIGENT_TIERING", "HIGH_PERFORMANCE"];
    var v2AllowedStorageClass = ["STANDARD", "STANDARD_IA", "GLACIER", "DEEP_ARCHIVE", "INTELLIGENT_TIERING", "HIGH_PERFORMANCE"];
    var obsAllowedAcl = ["private", "public-read", "public-read-write", "public-read-delivered", "public-read-write-delivered", "bucket-owner-full-control"];
    var v2AllowedAcl = ["private", "public-read", "public-read-write", "authenticated-read", "bucket-owner-read", "bucket-owner-full-control", "log-delivery-write"];
    var obsAllowedUri = ["Everyone", "Logdelivery"];
    var v2AllowedUri = ["http://acs.amazonaws.com/groups/global/AllUsers", "http://acs.amazonaws.com/groups/global/AuthenticatedUsers", "http://acs.amazonaws.com/groups/s3/LogDelivery"];
    var obsAllowedEvent = [
      "ObjectCreated:*",
      "ObjectCreated:Put",
      "ObjectCreated:Post",
      "ObjectCreated:Copy",
      "ObjectCreated:CompleteMultipartUpload",
      "ObjectRemoved:*",
      "ObjectRemoved:Delete",
      "ObjectRemoved:DeleteMarkerCreated"
    ];
    var v2AllowedEvent = [
      "s3:ObjectCreated:*",
      "s3:ObjectCreated:Put",
      "s3:ObjectCreated:Post",
      "s3:ObjectCreated:Copy",
      "s3:ObjectCreated:CompleteMultipartUpload",
      "s3:ObjectRemoved:*",
      "s3:ObjectRemoved:Delete",
      "s3:ObjectRemoved:DeleteMarkerCreated"
    ];
    var negotiateMethod = "HeadApiVersion";
    var customDomainCertificateMethod = "SetBucketCustomDomain";
    var obsSignatureContext = {
      signature: "obs",
      headerPrefix: "x-obs-",
      headerMetaPrefix: "x-obs-meta-",
      authPrefix: "OBS",
      stsToken: "x-obs-security-token"
    };
    var v2SignatureContext = {
      signature: "v2",
      headerPrefix: "x-amz-",
      headerMetaPrefix: "x-amz-meta-",
      authPrefix: "AWS",
      stsToken: "x-amz-security-token"
    };
    var TimedOutError = class _TimedOutError extends Error {
      constructor(host) {
        super("connect ETIMEDOUT " + host);
        this.errno = "ETIMEDOUT";
        this.code = "ETIMEDOUT";
        Error.captureStackTrace(this, _TimedOutError);
      }
    };
    function encodeURIWithSafe(str, safe, skipEncoding) {
      str = String(str);
      if (str.length === 0) {
        return "";
      }
      if (skipEncoding) {
        return str;
      }
      let ret;
      if (safe) {
        ret = [];
        for (const element of str) {
          ret.push(safe.indexOf(element) >= 0 ? element : encodeURIComponent(element));
        }
        ret = ret.join("");
      } else {
        ret = encodeURIComponent(str);
      }
      return ret.replace(/!/g, "%21").replace(/\*/g, "%2A").replace(/'/g, "%27").replace(/\(/g, "%28").replace(/\)/g, "%29");
    }
    function headerTostring(obj) {
      return JSON ? JSON.stringify(obj) : "";
    }
    function parseObjectFromHeaders(sentAs, headers) {
      let metadata = {};
      for (let key in headers) {
        if ({}.hasOwnProperty.call(headers, key)) {
          let k = String(key).toLowerCase();
          if (k.indexOf(sentAs) === 0) {
            metadata[k.slice(sentAs.length)] = headers[key];
          }
        }
      }
      return metadata;
    }
    function mkdirsSync(dirname) {
      if (fs2.existsSync(dirname)) {
        return true;
      }
      if (mkdirsSync(pathLib.dirname(dirname))) {
        fs2.mkdirSync(dirname);
        return true;
      }
      return false;
    }
    function isArray(obj) {
      return Object.prototype.toString.call(obj) === "[object Array]";
    }
    function isObject(obj) {
      return Object.prototype.toString.call(obj) === "[object Object]";
    }
    function makeObjFromXml(xml, methodName, log, bc) {
      try {
        const result = parser.parse(xml, options);
        if (result === null || result === void 0) {
          if (log.isLevelEnabled("error")) {
            log.runLog("error", methodName, "xml [" + xml + "] is not well-format");
          }
          return bc(new Error("xml is not well format"), null);
        }
        bc(null, result);
      } catch (err) {
        return bc(err, null);
      }
    }
    function getExpireDate(utcDateStr) {
      let date = new Date(Date.parse(utcDateStr));
      let hour = date.getUTCHours();
      let min = date.getUTCMinutes();
      let sec = date.getUTCSeconds();
      let day = date.getUTCDate();
      let moth = date.getUTCMonth() + 1;
      let year = date.getUTCFullYear();
      let expireDate = "";
      expireDate += year + "-";
      if (moth < 10) {
        expireDate += "0";
      }
      expireDate += moth + "-";
      if (day < 10) {
        expireDate += "0";
      }
      expireDate += day + "T";
      if (hour < 10) {
        expireDate += "0";
      }
      expireDate += hour + ":";
      if (min < 10) {
        expireDate += "0";
      }
      expireDate += min + ":";
      if (sec < 10) {
        expireDate += "0";
      }
      expireDate += sec + "Z";
      return expireDate;
    }
    function getDates(utcDateStr) {
      let date = new Date(Date.parse(utcDateStr));
      let hour = date.getUTCHours();
      let min = date.getUTCMinutes();
      let sec = date.getUTCSeconds();
      let day = date.getUTCDate();
      let moth = date.getUTCMonth() + 1;
      let year = date.getUTCFullYear();
      let shortDate = "";
      let longDate = "";
      shortDate += year;
      if (moth < 10) {
        shortDate += "0";
      }
      shortDate += moth;
      if (day < 10) {
        shortDate += "0";
      }
      shortDate += day;
      longDate += shortDate + "T";
      if (hour < 10) {
        longDate += "0";
      }
      longDate += hour;
      if (min < 10) {
        longDate += "0";
      }
      longDate += min;
      if (sec < 10) {
        longDate += "0";
      }
      longDate += sec + "Z";
      return [shortDate, longDate];
    }
    function getSignedAndCanonicalHeaders(header) {
      let arrheadKey = [];
      let arrhead = {};
      for (let key in header) {
        if ({}.hasOwnProperty.call(header, key)) {
          arrheadKey.push(key.toLowerCase());
          arrhead[key.toLowerCase()] = header[key];
        }
      }
      arrheadKey = arrheadKey.sort();
      let signedHeaders = "";
      let canonicalHeaders = "";
      for (let i = 0; i < arrheadKey.length; i++) {
        if (i !== 0) {
          signedHeaders += ";";
        }
        signedHeaders += arrheadKey[i];
        canonicalHeaders += arrheadKey[i] + ":" + arrhead[arrheadKey[i]] + "\n";
      }
      return [signedHeaders, canonicalHeaders];
    }
    function createV4Signature(shortDate, sk, region, stringToSign) {
      let dateKey = crypto.createHmac("sha256", "AWS4" + sk).update(shortDate).digest();
      let dateRegionKey = crypto.createHmac("sha256", dateKey).update(region).digest();
      let dateRegionServiceKey = crypto.createHmac("sha256", dateRegionKey).update("s3").digest();
      let signingKey = crypto.createHmac("sha256", dateRegionServiceKey).update("aws4_request").digest();
      return crypto.createHmac("sha256", signingKey).update(stringToSign).digest("hex");
    }
    function getV4Signature(shortDate, longDate, sk, region, canonicalRequest) {
      let scope = shortDate + "/" + region + "/s3/aws4_request";
      let stringToSign = "AWS4-HMAC-SHA256\n";
      stringToSign += longDate + "\n";
      stringToSign += scope + "\n";
      stringToSign += crypto.createHash("sha256").update(canonicalRequest).digest("hex");
      return createV4Signature(shortDate, sk, region, stringToSign);
    }
    function getXSdkDateIAMCloud() {
      const now = /* @__PURE__ */ new Date();
      const year = now.getUTCFullYear();
      const month = String(now.getUTCMonth() + 1).padStart(2, "0");
      const day = String(now.getUTCDate()).padStart(2, "0");
      const hours = String(now.getUTCHours()).padStart(2, "0");
      const minutes = String(now.getUTCMinutes()).padStart(2, "0");
      const seconds = String(now.getUTCSeconds()).padStart(2, "0");
      return `${year}${month}${day}T${hours}${minutes}${seconds}Z`;
    }
    function Utils(logger) {
      this.log = logger;
      this.ak = null;
      this.sk = null;
      this.permanentAk = null;
      this.permanentSk = null;
      this.securityToken = null;
      this.isSecure = true;
      this.server = null;
      this.pathStyle = false;
      this.signatureContext = null;
      this.isSignatureNegotiation = true;
      this.bucketSignatureCache = {};
      this.region = "";
      this.port = null;
      this.maxRetryCount = 3;
      this.timeout = 60;
      this.sslVerify = false;
      this.httpAgent = false;
      this.httpsAgent = false;
      this.noProxyList = [];
      this.obsSdkVersion = OBS_SDK_VERSION;
      this.isCname = false;
      this.bucketEventEmitters = {};
      this.maxConnections = 1e3;
      this.userAgent = "obs-sdk-js/" + this.obsSdkVersion;
      this.iam_domain = null;
      this.shadow_expires = DEFAULT_SHADOW_EXPIRES;
      this.is_shadow_client = false;
      this.shadow_expires_at = null;
      this.shadow_expires_at_milliseconds = null;
      this.is_shadow_client_ready = false;
    }
    Utils.prototype.encodeURIWithSafe = encodeURIWithSafe;
    Utils.prototype.mimeTypes = mimeTypes;
    Utils.prototype.close = function() {
      if (this.httpAgent) {
        this.httpAgent = null;
      }
      if (this.httpsAgent) {
        this.httpsAgent = null;
      }
      if (this.thirdHttpLib) {
        this.thirdHttpLib = null;
      }
    };
    Utils.prototype.refresh = async function(ak, sk, securityToken, is_shadow_client) {
      this.ak = ak ? String(ak).trim() : null;
      this.sk = sk ? String(sk).trim() : null;
      this.securityToken = securityToken ? String(securityToken).trim() : null;
      if (is_shadow_client) {
        await this.getTemporaryKeysFromCloudAlliance(this.ak, this.sk, this.iam_domain, this.shadow_expires);
      }
    };
    Utils.prototype.initFactory = async function(ak, sk, isSecure, server, pathStyle, signature, region, port, maxRetryCount, timeout, sslVerify, longConnection, securityToken, isSignatureNegotiation, isCname, maxConnections, httpAgent, httpsAgent, userAgent, thirdHttpLib, noProxyList, is_shadow_client, iam_domain, shadow_expires, verifyHostName) {
      this.is_shadow_client = is_shadow_client;
      this.iam_domain = iam_domain;
      shadow_expires = Number(shadow_expires);
      if (shadow_expires && (shadow_expires < 15 * 60 || shadow_expires > 60 * 60 * 24)) {
        throw new Error("Expire time is not valid!");
      }
      if (shadow_expires) {
        this.shadow_expires = shadow_expires;
      }
      if (httpAgent !== void 0) {
        this.httpAgent = httpAgent;
      }
      if (httpsAgent !== void 0) {
        this.httpsAgent = httpsAgent;
      }
      if (!server) {
        throw new Error("Server is not set");
      }
      if (is_shadow_client === true && !iam_domain) {
        throw new Error("iam_domain is not set");
      }
      server = String(server).trim();
      if (server.indexOf("https://") === 0) {
        server = server.slice("https://".length);
        isSecure = true;
      } else if (server.indexOf("http://") === 0) {
        server = server.slice("http://".length);
        isSecure = false;
      }
      let index = server.lastIndexOf("/");
      while (index >= 0) {
        server = server.slice(0, index);
        index = server.lastIndexOf("/");
      }
      index = server.indexOf(":");
      if (index >= 0) {
        port = server.slice(index + 1);
        server = server.slice(0, index);
      }
      this.server = server;
      if (/^[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+$/.test(this.server)) {
        pathStyle = true;
      }
      if (isSecure !== void 0) {
        this.isSecure = isSecure;
      }
      if (pathStyle !== void 0) {
        this.pathStyle = pathStyle;
      }
      if (signature !== void 0) {
        signature = String(signature).trim().toLowerCase();
      } else {
        signature = "obs";
      }
      if (isSignatureNegotiation !== void 0) {
        this.isSignatureNegotiation = isSignatureNegotiation;
      }
      this.isCname = isCname;
      if (this.pathStyle || this.isCname) {
        this.isSignatureNegotiation = false;
        if (signature === "obs") {
          signature = "v2";
        }
      }
      this.signatureContext = signature === "obs" ? obsSignatureContext : v2SignatureContext;
      if (region !== void 0) {
        this.region = String(region).trim();
      }
      this.port = port ? parseInt(port, 10) : this.isSecure ? 443 : 80;
      if (maxRetryCount !== void 0) {
        this.maxRetryCount = parseInt(maxRetryCount, 10);
      }
      if (timeout !== void 0) {
        this.timeout = parseInt(timeout, 10);
      }
      if (sslVerify !== void 0) {
        this.sslVerify = sslVerify;
      }
      if (verifyHostName !== void 0) {
        this.verifyHostName = verifyHostName;
      }
      if (maxConnections !== void 0) {
        this.maxConnections = parseInt(maxConnections, 10);
      }
      if (userAgent) {
        this.userAgent = userAgent;
      }
      if (noProxyList) {
        if (typeof noProxyList === "string") {
          this.noProxyList = noProxyList.split(",");
        }
        if (Array.isArray(noProxyList)) {
          this.noProxyList = noProxyList;
        }
      }
      if (thirdHttpLib) {
        this.thirdHttpLib = thirdHttpLib;
      }
      if (longConnection !== void 0 && Number(longConnection) >= 0) {
        if (!this.httpAgent) {
          this.httpAgent = new httpLib.Agent({ keepAlive: true, keepAliveMsecs: Number(longConnection) * 1e3, maxSockets: this.maxConnections, maxFreeSockets: this.maxConnections });
        }
        if (!this.httpsAgent) {
          this.httpsAgent = new httpsLib.Agent({ keepAlive: true, keepAliveMsecs: Number(longConnection) * 1e3, maxSockets: this.maxConnections, maxFreeSockets: this.maxConnections });
        }
      }
      await this.refresh(ak, sk, securityToken, is_shadow_client);
    };
    function generateSignatureCloudAlliance(request, ak, sk) {
      let access = ak;
      let secret = sk;
      let rawHost = request.host;
      let rawUri = request.path;
      let rawBody = request.body || "";
      let rawQueryString = request.queryString || "";
      const XSdkDate = getXSdkDateIAMCloud();
      const HTTPRequestMethod = request.method;
      if (rawUri.charAt(rawUri.length - 1) !== "/") {
        rawUri += "/";
      }
      const CanonicalURI = rawUri;
      const CanonicalQueryString = rawQueryString;
      const CanonicalHeaders = `content-type:application/json
host:${rawHost}
x-sdk-date:${XSdkDate}
`;
      const SignedHeaders = "content-type;host;x-sdk-date";
      const HashedRequestPayload = crypto.createHash("sha256").update(rawBody).digest("hex");
      const CanonicalRequest = `${HTTPRequestMethod}
${CanonicalURI}
${CanonicalQueryString}
${CanonicalHeaders}
${SignedHeaders}
${HashedRequestPayload}`;
      const HashedCanonicalRequest = crypto.createHash("sha256").update(CanonicalRequest).digest("hex");
      const Algorithm = "SDK-HMAC-SHA256";
      const StringToSign = `${Algorithm}
${XSdkDate}
${HashedCanonicalRequest}`;
      const Signature = crypto.createHmac("sha256", secret).update(StringToSign).digest("hex");
      return {
        Host: rawHost,
        XSdkDate,
        Authorization: `${Algorithm} Access=${access}, SignedHeaders=${SignedHeaders}, Signature=${Signature}`
      };
    }
    function parseExpirationTime(expiresAtStr) {
      return new Date(expiresAtStr).getTime();
    }
    Utils.prototype.waitForCloudAllianceGetsReady = async function() {
      const startTime = Date.now();
      const timeout = 60 * 1e3;
      while (!this.is_shadow_client_ready) {
        if (Date.now() - startTime > timeout) {
          throw new Error("Timeout: Shadow client not ready");
        }
        await new Promise((resolve) => setTimeout(resolve, 1e3));
      }
    };
    Utils.prototype.refreshShadowClient = async function() {
      await this.waitForCloudAllianceGetsReady();
      if (!this.permanentAk || !this.permanentSk) {
        throw new Error("Initialization: Shadow client not ready");
      }
      this.is_shadow_client_ready = false;
      await this.getTemporaryKeysFromCloudAlliance(this.permanentAk, this.permanentSk, this.iam_domain, this.shadow_expires);
    };
    Utils.prototype.checkKeysExpiredAndRefresh = async function() {
      const now = Date.now();
      const timeLeft = this.shadow_expires_at_milliseconds - now;
      let log = this.log;
      if (timeLeft <= 5 * 60 * 1e3) {
        this.is_shadow_client_ready = false;
        log.runLog("warn", "CloudAllianceTempKeys", "Temp keys will expire soon, refreshing");
        await this.getTemporaryKeysFromCloudAlliance(this.permanentAk, this.permanentSk, this.iam_domain, this.shadow_expires);
      }
    };
    Utils.prototype.getTemporaryKeysFromCloudAlliance = async function(ak, sk, iam_domain, shadow_expires) {
      const request = {
        method: "POST",
        host: iam_domain,
        path: IAM_DOMAIN_PATH_EXTENSION,
        body: JSON.stringify({
          auth: {
            identity: {
              methods: ["token"],
              token: {
                duration_seconds: String(shadow_expires)
              }
            }
          }
        })
      };
      const validAk = this.permanentAk ? this.permanentAk : ak;
      const validSk = this.permanentSk ? this.permanentSk : sk;
      const { Host, XSdkDate, Authorization } = generateSignatureCloudAlliance(request, validAk, validSk);
      const options2 = {
        hostname: Host,
        path: request.path + (request.queryString ? `?${request.queryString}` : ""),
        method: request.method,
        headers: {
          "Content-Type": "application/json",
          "Host": Host,
          "X-Sdk-Date": XSdkDate,
          "Authorization": Authorization
        }
      };
      if (this.httpsAgent) {
        options2.agent = this.httpsAgent;
      }
      let log = this.log;
      let self = this;
      return new Promise((resolve, reject) => {
        const req = httpsLib.request(options2, (res) => {
          let responseData = "";
          res.on("data", (chunk) => {
            responseData += chunk;
          });
          res.on("end", () => {
            let parsed;
            try {
              parsed = JSON.parse(responseData);
            } catch (e) {
              reject(new Error("Failed to parse IAM response: " + responseData));
              return;
            }
            const response = parsed;
            if (res.statusCode >= 200 && res.statusCode < 300) {
              const validResponse = response.credential;
              self.permanentAk = validAk;
              self.permanentSk = validSk;
              self.ak = validResponse.access;
              self.sk = validResponse.secret;
              self.securityToken = validResponse.securitytoken;
              self.shadow_expires_at = validResponse.expires_at;
              self.shadow_expires_at_milliseconds = parseExpirationTime(validResponse.expires_at);
              self.refresh(validResponse.access, validResponse.secret, self.securityToken, false).then(() => {
                self.is_shadow_client_ready = true;
                log.runLog("info", "CloudAllianceTempKeys", "response statusCode:" + res.statusCode);
                resolve();
              }).catch((err) => {
                reject(err);
              });
            } else {
              req.removeAllListeners("abort");
              req.abort();
              if (log.isLevelEnabled("error")) {
                log.runLog("error", "", "get temporary keys from cloud alliance error [" + headerTostring(response.error) + "]");
              }
              reject(new Error(response.error.message));
            }
          });
        });
        req.on("error", (err) => {
          req.removeAllListeners("abort");
          req.abort();
          if (log.isLevelEnabled("error")) {
            log.runLog("error", "", "get temporary keys from cloud alliance error [" + headerTostring(err) + "]");
          }
          if (log.isLevelEnabled("warn")) {
            log.runLog("warn", "", err);
          }
          reject(new Error(err));
        });
        req.write(request.body);
        req.end();
      });
    };
    Utils.prototype.SseKmsAdapter = function(value, signatureContext) {
      value = value || "";
      value = String(value);
      let index = value.indexOf("aws:");
      if (signatureContext.signature === "obs") {
        return index === 0 ? value.slice(4) : value;
      }
      return index === 0 ? value : "aws:" + value;
    };
    Utils.prototype.BucketAdapter = function(value, signatureContext) {
      value = value || "";
      value = String(value);
      let index = value.indexOf("arn:aws:s3:::");
      if (signatureContext.signature === "obs") {
        return index === 0 ? value.slice("arn:aws:s3:::".length) : value;
      }
      return index === 0 ? value : "arn:aws:s3:::" + value;
    };
    Utils.prototype.EventAdapter = function(value, signatureContext) {
      value = value || "";
      value = String(value);
      if (signatureContext.signature === "obs") {
        if (obsAllowedEvent.indexOf(value) >= 0) {
          return value;
        }
        if (v2AllowedEvent.indexOf(value) >= 0) {
          return value.substring(3);
        }
        return "";
      }
      if (v2AllowedEvent.indexOf(value) >= 0) {
        return value;
      }
      if (obsAllowedEvent.indexOf(value) >= 0) {
        return "s3:" + value;
      }
      return "";
    };
    Utils.prototype.URIAdapter = function(value, signatureContext) {
      value = value || "";
      value = String(value);
      if (signatureContext.signature === "obs") {
        if (obsAllowedUri.indexOf(value) >= 0) {
          return value;
        }
        if (value === "AllUsers" || value === "http://acs.amazonaws.com/groups/global/AllUsers") {
          return "Everyone";
        }
        if (value === "LogDelivery" || value === "http://acs.amazonaws.com/groups/s3/LogDelivery") {
          return "LogDelivery";
        }
        return "";
      }
      if (v2AllowedUri.indexOf(value) >= 0) {
        return value;
      }
      if (value === "Everyone" || value === "AllUsers") {
        return "http://acs.amazonaws.com/groups/global/AllUsers";
      }
      if (value === "AuthenticatedUsers") {
        return "http://acs.amazonaws.com/groups/global/AuthenticatedUsers";
      }
      if (value === "LogDelivery") {
        return "http://acs.amazonaws.com/groups/s3/LogDelivery";
      }
      return "";
    };
    Utils.prototype.StorageClassAdapter = function(value, signatureContext) {
      value = value || "";
      value = String(value).toUpperCase();
      if (signatureContext.signature === "obs") {
        if (obsAllowedStorageClass.indexOf(value) >= 0) {
          return value;
        }
        if (value === "STANDARD_IA") {
          return "WARM";
        }
        if (value === "GLACIER") {
          return "COLD";
        }
        return "";
      }
      if (v2AllowedStorageClass.indexOf(value) >= 0) {
        if (value === "INTELLIGENT_TIERING") {
          this.log.runLog("warn", "Intelligent tiering supports only OBS signature");
        }
        return value;
      }
      if (value === "WARM") {
        return "STANDARD_IA";
      }
      if (value === "COLD") {
        return "GLACIER";
      }
      return "";
    };
    Utils.prototype.ACLAdapter = function(value, signatureContext) {
      value = value || "";
      value = String(value).toLowerCase();
      if (signatureContext.signature === "obs") {
        if (obsAllowedAcl.indexOf(value) >= 0) {
          return value;
        }
        return "";
      }
      if (value === "public-read-delivered") {
        value = "public-read";
      } else if (value === "public-read-write-delivered") {
        value = "public-read-write";
      }
      if (v2AllowedAcl.indexOf(value) >= 0) {
        return value;
      }
      return "";
    };
    Utils.prototype.doExec = function(funcName, param, callback) {
      let opt = this.makeParam(funcName, param);
      if ("err" in opt) {
        return callback(opt.err, null);
      }
      this.sendRequest(funcName, opt, callback);
    };
    Utils.prototype.doNegotiation = function(funcName, param, callback, checkBucket, checkCache, setCache) {
      let o = null;
      let that = this;
      if (checkCache && param.Bucket) {
        let item = that.bucketSignatureCache[param.Bucket];
        if (item && item.signatureContext && item.expireTime > (/* @__PURE__ */ new Date()).getTime()) {
          param.signatureContext = item.signatureContext;
          let opt = that.makeParam(funcName, param);
          if ("err" in opt) {
            return callback(opt.err, null);
          }
          opt.signatureContext = item.signatureContext;
          return that.sendRequest(funcName, opt, callback);
        }
        o = this.bucketEventEmitters[param.Bucket];
        if (!o) {
          o = {
            s: 0
          };
          this.bucketEventEmitters[param.Bucket] = o;
        }
        if (o.s) {
          o.e.once("done", () => {
            that.doNegotiation(funcName, param, callback, checkBucket, checkCache, setCache);
          });
          return;
        }
        o.e = new events.EventEmitter();
        o.s = 1;
      }
      this.doExec(negotiateMethod, checkBucket ? { Bucket: param.Bucket } : {}, function(err, result) {
        if (err) {
          callback(err, null);
          if (o) {
            o.s = 0;
            o.e.emit("done");
          }
          return;
        }
        if (checkBucket && result.CommonMsg.Status === 404 || result.CommonMsg.Status >= 500) {
          callback(err, result);
          if (o) {
            o.s = 0;
            o.e.emit("done");
          }
          return;
        }
        let signatureContext = v2SignatureContext;
        if (result.CommonMsg.Status < 300 && result.InterfaceResult && result.InterfaceResult.ApiVersion >= "3.0") {
          signatureContext = obsSignatureContext;
        }
        if (setCache) {
          that.bucketSignatureCache[param.Bucket] = {
            signatureContext,
            expireTime: (/* @__PURE__ */ new Date()).getTime() + 15 + Math.ceil(Math.random() * 5) * 60 * 1e3
          };
        }
        if (o) {
          o.s = 0;
          o.e.emit("done");
        }
        param.signatureContext = signatureContext;
        let opt = that.makeParam(funcName, param);
        if ("err" in opt) {
          return callback(opt.err, null);
        }
        opt.signatureContext = signatureContext;
        that.sendRequest(funcName, opt, callback);
      });
    };
    Utils.prototype.exec = function(funcName, param, callback) {
      let that = this;
      if (that.isSignatureNegotiation && funcName !== negotiateMethod) {
        if (funcName === "ListBuckets") {
          that.doNegotiation(funcName, param, callback, false, false, false);
        } else if (funcName === "CreateBucket") {
          let _callback = function(err, result) {
            if (!err && result.CommonMsg.Status === 400 && result.CommonMsg.Message === "Unsupported Authorization Type" && param.signatureContext && param.signatureContext.signature === "v2") {
              param.signatureContext = v2SignatureContext;
              let opt = that.makeParam(funcName, param);
              if ("err" in opt) {
                return callback(opt.err, null);
              }
              opt.signatureContext = param.signatureContext;
              that.sendRequest(funcName, opt, callback);
              return;
            }
            callback(err, result);
          };
          that.doNegotiation(funcName, param, _callback, false, true, false);
        } else if (funcName === "DeleteObjects" && param.EncodingType === "url") {
          param.Objects.map((e) => {
            e.Key = encodeURIComponent(e.Key);
            return e;
          });
          that.doNegotiation(funcName, param, callback, true, true, true);
        } else {
          that.doNegotiation(funcName, param, callback, true, true, true);
        }
        return;
      }
      that.doExec(funcName, param, callback);
    };
    Utils.prototype.toXml = function(mXml, xmlMeta, root, sentAs, signatureContext) {
      let xml = "";
      if (root !== null) {
        xml += this.buildXml(mXml, xmlMeta, root, sentAs, signatureContext);
        return xml;
      }
      for (let key in xmlMeta) {
        if (key in mXml) {
          let meta = xmlMeta[key];
          xml += this.buildXml(mXml, meta, key, meta.sentAs || key, signatureContext);
        }
      }
      return xml;
    };
    Utils.prototype.buildXml = function(mXml, xmlMeta, key, sentAs, signatureContext) {
      let xml = "";
      let type = xmlMeta.type;
      if (type === "array") {
        for (let i = 0; i < mXml[key].length; i++) {
          if (xmlMeta.items.type === "object") {
            if (!mXml[key][i]) {
              return xml;
            }
            let result = this.toXml(mXml[key][i], xmlMeta.items.parameters, null, null, signatureContext);
            if (result !== "") {
              xml += "<" + sentAs + ">" + result + "</" + sentAs + ">";
            }
          } else if (xmlMeta.items.type === "adapter") {
            xml += "<" + sentAs + ">" + String(this[key + "Adapter"](mXml[key][i], signatureContext)).replace(/&/g, "&amp;").replace(/'/g, "&apos;").replace(/"/g, "&quot;") + "</" + sentAs + ">";
          } else if (xmlMeta.items.type !== "array") {
            xml += "<" + sentAs + ">" + String(mXml[key][i]).replace(/&/g, "&amp;").replace(/'/g, "&apos;").replace(/"/g, "&quot;") + "</" + sentAs + ">";
          }
        }
      } else if (type === "object") {
        if (!mXml[key]) {
          return xml;
        }
        let result = this.toXml(mXml[key], xmlMeta.parameters, null, null, signatureContext);
        if (result !== "") {
          xml += "<" + sentAs;
          if ("data" in xmlMeta) {
            if ("xsiNamespace" in xmlMeta.data) {
              xml += ' xmlns:xsi="' + xmlMeta.data.xsiNamespace + '"';
            }
            if ("xsiType" in xmlMeta.data) {
              xml += ' xsi:type="' + mXml[key][xmlMeta.data.xsiType] + '"';
            }
          }
          xml += ">";
          xml += result + "</" + sentAs + ">";
        }
      } else if (!xmlMeta.notAllowEmpty || String(mXml[key]) !== "") {
        if (type === "adapter") {
          xml += "<" + sentAs + ">" + String(this[key + "Adapter"](mXml[key], signatureContext)).replace(/&/g, "&amp;").replace(/'/g, "&apos;").replace(/"/g, "&quot;") + "</" + sentAs + ">";
        } else if (type !== "ignore") {
          xml += "<" + sentAs + ">" + String(mXml[key]).replace(/&/g, "&amp;").replace(/'/g, "&apos;").replace(/"/g, "&quot;") + "</" + sentAs + ">";
        }
      }
      if (xml && xmlMeta.wrapper) {
        let _wrapper = xmlMeta.wrapper;
        xml = "<" + _wrapper + ">" + xml + "</" + _wrapper + ">";
      }
      return xml;
    };
    Utils.prototype.jsonToObject = function(model, obj, root, ifRootXMlDecode) {
      let opt = {};
      if (root !== null) {
        this.buildObject(model, obj, root, opt, ifRootXMlDecode);
      } else {
        for (let key in model) {
          if ({}.hasOwnProperty.call(model, key)) {
            this.buildObject(model, obj, key, opt, ifRootXMlDecode);
          }
        }
      }
      return opt;
    };
    Utils.prototype.buildObject = function(model, obj, key, opt, ifRootXMlDecode) {
      let setValue = function(value) {
        return value && model[key].decode && ifRootXMlDecode ? decodeURIComponent(value.replace(/\+/g, "%20")) : value;
      };
      if (isObject(obj)) {
        let flag = true;
        let wrapper = model[key].wrapper;
        if (wrapper && wrapper in obj) {
          obj = obj[wrapper];
          flag = isObject(obj);
        }
        if (flag) {
          let sentAs = model[key].sentAs || key;
          if (sentAs in obj) {
            if (model[key].type === "object") {
              opt[key] = this.jsonToObject(model[key].parameters, obj[sentAs], null, ifRootXMlDecode);
            } else if (model[key].type === "array") {
              let arr = [];
              if (!isArray(obj[sentAs])) {
                arr[0] = model[key].items.type === "object" ? this.jsonToObject(model[key].items.parameters, obj[sentAs], null, ifRootXMlDecode) : setValue(obj[sentAs] || "");
              } else {
                for (let i = 0; i < obj[sentAs].length; i++) {
                  arr[i] = model[key].items.type === "object" ? this.jsonToObject(model[key].items.parameters, obj[sentAs][i], null, ifRootXMlDecode) : setValue(obj[sentAs][i]);
                }
              }
              opt[key] = arr;
            } else {
              opt[key] = setValue(obj[sentAs]);
            }
          }
        }
      }
      if (opt[key] === void 0) {
        if (model[key].type === "object") {
          opt[key] = model[key].parameters ? this.jsonToObject(model[key].parameters, null, null, ifRootXMlDecode) : {};
        } else if (model[key].type === "array") {
          opt[key] = [];
        } else {
          opt[key] = "";
        }
      }
    };
    Utils.prototype.makeParam = function(methodName, param) {
      let signatureContext = param.signatureContext || this.signatureContext;
      let model = signatureContext.signature === "obs" ? obsModel[methodName] : v2Model[methodName];
      let method = model.httpMethod;
      let uri = "/";
      let urlPath = "";
      let xml = "";
      let exheaders = {};
      let opt = {};
      opt.$requestHook = param.RequestHook;
      opt.$pipeHook = param.PipeHook;
      opt.$responseHook = param.ResponseHook;
      opt.$highWaterMark = param.HighWaterMark;
      if (methodName === customDomainCertificateMethod && param.DomainBody) {
        checkCustomDomainCertificateParams(param.DomainBody, this.log, methodName, opt);
      }
      if ("urlPath" in model) {
        urlPath += "?";
        urlPath += model.urlPath;
      }
      for (let key in model.parameters) {
        if ({}.hasOwnProperty.call(model.parameters, key)) {
          let meta = model.parameters[key];
          if (key === "Bucket" && this.isCname) {
            continue;
          }
          let _value = param[key];
          if (meta.required && (_value === null || _value === void 0 || Object.prototype.toString.call(_value) === "[object String]" && _value === "")) {
            opt.err = key + " is a required element!";
            if (this.log.isLevelEnabled("warn")) {
              this.log.runLog("warn", methodName, opt.err);
            }
            return opt;
          }
          if (_value !== null && _value !== void 0) {
            if (meta.type === "srcFile" || meta.type === "dstFile") {
              opt[meta.type] = _value;
              continue;
            }
            if (meta.type === "plain") {
              opt[key] = _value;
            }
            let sentAs = meta.sentAs || key;
            if (meta.withPrefix) {
              sentAs = signatureContext.headerPrefix + sentAs;
            }
            if (meta.location === "uri") {
              if (uri !== "/") {
                uri += "/";
              }
              uri += _value;
            } else if (meta.location === "header") {
              let safe = meta.encodingSafe || " ;/?:@&=+$,";
              if (meta.type === "object") {
                if (signatureContext.headerMetaPrefix === sentAs) {
                  for (let item in _value) {
                    if ({}.hasOwnProperty.call(_value, item)) {
                      let value = _value[item];
                      item = String(item).trim().toLowerCase();
                      exheaders[item.indexOf(sentAs) === 0 ? item : sentAs + item] = encodeURIWithSafe(value, safe);
                    }
                  }
                }
              } else if (meta.type === "array") {
                let arr = [];
                for (let i = 0; i < _value.length; i++) {
                  arr.push(encodeURIWithSafe(_value[i], safe));
                }
                exheaders[sentAs] = arr;
              } else if (meta.type === "password") {
                exheaders[sentAs] = Buffer.from(_value, "utf8").toString("base64");
                let pwdSentAs = sentAs + "-MD5";
                exheaders[pwdSentAs] = this.bufMD5(_value);
              } else if (meta.type === "number" && !isNaN(Number(_value))) {
                exheaders[sentAs] = encodeURIWithSafe(String(_value), safe);
              } else if (meta.type === "boolean") {
                exheaders[sentAs] = encodeURIWithSafe(_value ? "true" : "false", safe);
              } else if (meta.type === "adapter") {
                let val = this[key + "Adapter"](_value, signatureContext);
                if (val) {
                  exheaders[sentAs] = encodeURIWithSafe(String(val), safe);
                }
              } else {
                exheaders[sentAs] = encodeURIWithSafe(String(_value), safe, meta.skipEncoding);
              }
            } else if (meta.location === "urlPath") {
              let sep = urlPath === "" ? "?" : "&";
              let value = _value;
              if (meta.type !== "number" || meta.type === "number" && Number(value) >= 0) {
                urlPath += sep + encodeURIWithSafe(sentAs, "/") + "=" + encodeURIWithSafe(String(value), "/");
              }
            } else if (meta.location === "xml") {
              let mxml = this.toXml(param, meta, key, sentAs, signatureContext);
              if (mxml) {
                xml += mxml;
              }
            } else if (meta.location === "body") {
              xml = _value;
              exheaders["Content-Type"] = "application/json";
            }
          }
        }
      }
      if ("data" in model && "xmlRoot" in model.data) {
        if (xml || model.data.xmlAllowEmpty) {
          let xmlRoot = model.data.xmlRoot;
          xml = "<" + xmlRoot + ">" + xml + "</" + xmlRoot + ">";
        }
      }
      exheaders.Host = this.server;
      if (!this.pathStyle && !this.isCname) {
        let uriList = uri.split("/");
        if (uriList.length >= 2 && uriList[1]) {
          exheaders.Host = uriList[1] + "." + exheaders.Host;
          let requestUri = uri.replace(uriList[1], "");
          if (requestUri.indexOf("//") === 0) {
            requestUri = requestUri.slice(1);
          }
          if (signatureContext.signature === "v4") {
            uri = requestUri;
          } else if (requestUri === "/") {
            uri += "/";
          }
          opt.requestUri = encodeURIWithSafe(requestUri, "/");
        }
      }
      opt.method = method;
      opt.uri = encodeURIWithSafe(uri, "/");
      opt.urlPath = urlPath;
      if (xml) {
        if (!(xml instanceof streamLib.Readable)) {
          let body = Buffer.from(String(xml), "utf8");
          if (model.data && model.data.md5) {
            exheaders["Content-MD5"] = this.bufMD5(body);
          }
          exheaders["Content-Length"] = body.length === 0 ? "0" : String(body.length);
        }
        opt.xml = xml;
        if (this.log.isLevelEnabled("debug")) {
          this.log.runLog("debug", methodName, "request content:" + xml);
        }
      }
      opt.headers = exheaders;
      if ("srcFile" in opt) {
        if (!fs2.existsSync(opt.srcFile)) {
          opt.err = "the file [" + opt.srcFile + "] is not exist!";
          if (this.log.isLevelEnabled("error")) {
            this.log.runLog("error", methodName, opt.err);
          }
          return opt;
        }
        let fileSize = fs2.statSync(opt.srcFile).size;
        if ("Content-Length" in opt.headers || "PartSize" in opt || "Offset" in opt) {
          let offset = opt.Offset;
          offset = offset && offset >= 0 && offset < fileSize ? offset : 0;
          let partSize;
          if ("PartSize" in opt) {
            partSize = opt.PartSize;
          } else if ("Content-Length" in opt.headers) {
            partSize = parseInt(opt.headers["Content-Length"], 10);
          } else {
            partSize = fileSize;
          }
          partSize = partSize && partSize > 0 && partSize <= fileSize - offset ? partSize : fileSize - offset;
          opt.PartSize = partSize;
          opt.Offset = offset;
          opt.headers["Content-Length"] = String(opt.PartSize);
        }
      } else if ("PartSize" in opt) {
        opt.headers["Content-Length"] = String(opt.PartSize);
      }
      return opt;
    };
    Utils.prototype.sendRequest = function(funcName, opt, bc, retryCount) {
      if (retryCount === void 0) {
        retryCount = 1;
      }
      let that = this;
      let readable = opt.xml instanceof streamLib.Readable || opt.ProgressCallback;
      that.makeRequest(funcName, opt, retryCount, function(err, msg) {
        if (err) {
          if (err.message === "redirect") {
            let uri = urlLib.parse(err.location);
            opt.headers.Host = uri.hostname;
            opt.protocol = uri.protocol;
            opt.port = uri.port || (opt.protocol && opt.protocol.toLowerCase().indexOf("https") === 0 ? 443 : 80);
            that.sendRequest(funcName, opt, bc, retryCount + 1);
            return;
          }
          if (err.message !== "pause" && !readable && msg !== "PREMATURE_END" && msg !== "SELF_SIGNED_CERT_IN_CHAIN" && msg !== "DEPTH_ZERO_SELF_SIGNED_CERT" && retryCount <= that.maxRetryCount) {
            that.sendRequest(funcName, opt, bc, retryCount + 1);
            return;
          }
        }
        bc(err, msg);
      });
    };
    Utils.prototype.doAuth = function(opt, methodName, signatureContext) {
      let interestHeader = ["Content-MD5", "Content-Type", "Date"];
      let log = this.log;
      let hasSecurityToken = false;
      let securityToken = "";
      let stringToSign = opt.method + "\n";
      for (let i = 0; i < interestHeader.length; i++) {
        if (interestHeader[i] in opt.headers) {
          stringToSign += opt.headers[interestHeader[i]];
        }
        stringToSign += "\n";
      }
      let temp = [];
      for (let originKey of Object.keys(opt.headers)) {
        let lowerKey = originKey.toLowerCase();
        if (lowerKey.indexOf(signatureContext.headerPrefix) === 0) {
          temp.push({
            key: lowerKey,
            value: opt.headers[originKey]
          });
        }
        if (!hasSecurityToken && lowerKey === signatureContext.stsToken) {
          hasSecurityToken = true;
          securityToken = opt.headers[originKey];
        }
      }
      temp = temp.sort(function(obj1, obj2) {
        if (obj1.key < obj2.key) {
          return -1;
        }
        if (obj1.key > obj2.key) {
          return 1;
        }
        return 0;
      });
      for (let i = 0; i < temp.length; i++) {
        let key = temp[i].key;
        let val = key.indexOf(signatureContext.headerMetaPrefix) === 0 ? temp[i].value.trim() : temp[i].value;
        stringToSign += key + ":" + val + "\n";
      }
      let path2 = opt.uri;
      if (this.isCname) {
        if (path2 === "/") {
          path2 += opt.headers.Host + "/";
        } else if (path2.indexOf("/") === 0) {
          path2 = "/" + opt.headers.Host + path2;
        }
      }
      if (opt.urlPath) {
        let _path = opt.urlPath.slice(1);
        let arrPath = _path.split("&").sort();
        let urlPath = "";
        for (let i = 0; i < arrPath.length; i++) {
          let listvar = arrPath[i].split("=");
          let key = decodeURIComponent(listvar[0]);
          if (allowedResourceParameterNames.indexOf(key.toLowerCase()) >= 0) {
            urlPath += urlPath === "" ? "?" : "&";
            urlPath += key;
            if (listvar.length === 2 && listvar[1]) {
              urlPath += "=" + decodeURIComponent(listvar[1]);
            }
          }
        }
        path2 += urlPath;
      }
      stringToSign += path2;
      let logStringToSign = stringToSign;
      if (hasSecurityToken) {
        logStringToSign = logStringToSign.replace(securityToken, "*****");
      }
      if (log.isLevelEnabled("debug")) {
        log.runLog("debug", methodName, "stringToSign:" + logStringToSign);
      }
      opt.headers.Authorization = signatureContext.authPrefix + " " + this.ak + ":" + crypto.createHmac("sha1", this.sk).update(stringToSign).digest("base64");
    };
    Utils.prototype.v4Auth = function(opt, methodName, signatureContext) {
      opt.headers[signatureContext.headerPrefix + "content-sha256"] = UNSIGNED_PAYLOAD;
      let header = opt.headers;
      let log = this.log;
      let shortDate = null;
      let longDate = null;
      if (signatureContext.headerPrefix + "date" in header) {
        longDate = header[signatureContext.headerPrefix + "date"];
        shortDate = longDate.slice(0, longDate.indexOf("T"));
      } else {
        let dates = getDates(header.Date);
        shortDate = dates[0];
        longDate = dates[1];
      }
      let credential = this.ak + "/" + shortDate + "/" + this.region + "/s3/aws4_request";
      let signedAndCanonicalHeaders = getSignedAndCanonicalHeaders(header);
      let signedHeaders = signedAndCanonicalHeaders[0];
      let canonicalHeaders = signedAndCanonicalHeaders[1];
      let canonicalQueryString = "";
      if (opt.urlPath) {
        let path2 = opt.urlPath.slice(1);
        let arrPath = path2.split("&").sort();
        for (let i = 0; i < arrPath.length; i++) {
          canonicalQueryString += arrPath[i];
          if (arrPath[i].indexOf("=") === -1) {
            canonicalQueryString += "=";
          }
          if (i !== arrPath.length - 1) {
            canonicalQueryString += "&";
          }
        }
      }
      let canonicalRequest = opt.method + "\n";
      canonicalRequest += opt.uri + "\n";
      canonicalRequest += canonicalQueryString + "\n";
      canonicalRequest += canonicalHeaders + "\n";
      canonicalRequest += signedHeaders + "\n";
      canonicalRequest += UNSIGNED_PAYLOAD;
      if (log.isLevelEnabled("debug")) {
        log.runLog("debug", methodName, "canonicalRequest:" + canonicalRequest);
      }
      let signature = getV4Signature(shortDate, longDate, this.sk, this.region, canonicalRequest);
      opt.headers.Authorization = "AWS4-HMAC-SHA256 Credential=" + credential + ",SignedHeaders=" + signedHeaders + ",Signature=" + signature;
    };
    Utils.prototype.parseCommonHeaders = function(opt, headers, signatureContext) {
      for (let key in commonHeaders) {
        if ({}.hasOwnProperty.call(commonHeaders, key)) {
          opt.InterfaceResult[commonHeaders[key]] = headers[key];
        }
      }
      opt.InterfaceResult.RequestId = headers[signatureContext.headerPrefix + "request-id"];
      opt.InterfaceResult.Id2 = headers[signatureContext.headerPrefix + "id-2"];
      opt.CommonMsg.RequestId = opt.InterfaceResult.RequestId;
      opt.CommonMsg.Id2 = opt.InterfaceResult.Id2;
    };
    Utils.prototype.contrustCommonMsg = function(opt, obj, headers, methodName, signatureContext) {
      opt.InterfaceResult = {};
      let log = this.log;
      this.parseCommonHeaders(opt, headers, signatureContext);
      if (log.isLevelEnabled("info")) {
        log.runLog("info", methodName, "request finished with request id:" + opt.InterfaceResult.RequestId);
      }
      for (let key in obj) {
        if (obj[key].location !== "header") {
          continue;
        }
        let sentAs = obj[key].sentAs || key;
        if (obj[key].withPrefix) {
          sentAs = signatureContext.headerPrefix + sentAs;
        }
        if (obj[key].type === "object") {
          opt.InterfaceResult[key] = parseObjectFromHeaders(sentAs, headers);
          continue;
        }
        let val = headers[sentAs];
        if (val === void 0) {
          val = headers[sentAs.toLowerCase()];
        }
        if (val !== void 0) {
          opt.InterfaceResult[key] = val;
        }
      }
    };
    Utils.prototype.getRequest = function(methodName, serverback, dstFile, saveAsStream, readable, signatureContext, retryCount, doAbort, bc, progressCallback) {
      let opt = {};
      let log = this.log;
      let model = signatureContext.signature === "obs" ? obsModel[methodName + "Output"] : v2Model[methodName + "Output"];
      model = model || {};
      let obj = model.parameters || {};
      let headers = serverback.headers;
      opt.CommonMsg = {
        Status: serverback.statusCode,
        Code: headers[signatureContext.headerPrefix + "error-code"] || "",
        Message: headers[signatureContext.headerPrefix + "error-message"] || "",
        HostId: "",
        RequestId: "",
        InterfaceResult: null,
        QosDelayTime: headers[signatureContext.headerPrefix + "qos-delay-time"] || ""
      };
      if (this.thirdHttpLib) {
        for (let key in headers) {
          if ({}.hasOwnProperty.call(headers, key)) {
            if (isArray(headers[key]) && headers[key].length === 1) {
              headers[key] = headers[key][0];
            }
          }
        }
      }
      if (log.isLevelEnabled("info")) {
        log.runLog("info", methodName, "get response start, statusCode:" + serverback.statusCode);
      }
      if (log.isLevelEnabled("debug")) {
        log.runLog("debug", methodName, "response msg :statusCode:" + serverback.statusCode + ", headers:" + headerTostring(headers));
      }
      let doLog = function() {
        if (log.isLevelEnabled("debug")) {
          let logMsg = "Status:" + opt.CommonMsg.Status + ", Code:" + opt.CommonMsg.Code + ", Message:" + opt.CommonMsg.Message;
          log.runLog("debug", methodName, "exec interface " + methodName + " finish, " + logMsg);
        }
        bc(null, opt);
      };
      let that = this;
      if (serverback.statusCode >= 300 && serverback.statusCode < 400 && serverback.statusCode !== 304 && !readable && retryCount <= that.maxRetryCount) {
        let location = headers.location || headers.Location;
        if (location) {
          serverback.req.removeAllListeners("abort");
          serverback.req.abort();
          doAbort();
          if (log.isLevelEnabled("warn")) {
            let err = "http code is 3xx, need to redirect to " + location;
            log.runLog("warn", methodName, err);
          }
          let redirectErr = new Error("redirect");
          redirectErr.location = location;
          return bc(redirectErr);
        }
        if (log.isLevelEnabled("error")) {
          log.runLog("error", methodName, "get redirect code 3xx, but no location in headers");
        }
      }
      if (serverback.statusCode < 300) {
        let getCount = 0;
        let objectTotalSize = headers["content-length"];
        let writeStart = (/* @__PURE__ */ new Date()).getTime();
        let progressListener = null;
        if (dstFile) {
          let fileDir = pathLib.dirname(dstFile);
          if (!mkdirsSync(fileDir)) {
            return bc(new Error("failed to create file:" + dstFile), null);
          }
          if (progressCallback) {
            progressListener = function(data) {
              getCount += data.length;
              progressCallback(getCount, objectTotalSize, ((/* @__PURE__ */ new Date()).getTime() - writeStart) / 1e3, data);
            };
            serverback.on("data", progressListener);
          }
          let stream = fs2.createWriteStream(dstFile);
          stream.once("close", function() {
            if (opt.InterfaceResult && opt.InterfaceResult.ContentLength !== void 0 && fs2.existsSync(dstFile)) {
              let fstat = fs2.statSync(dstFile);
              if (fstat.size !== parseInt(opt.InterfaceResult.ContentLength, 10)) {
                return bc(new Error("premature end of Content-Length delimiter message body (expected:" + opt.InterfaceResult.ContentLength + "; received:" + fstat.size + ")"), "PREMATURE_END");
              }
            }
            doLog();
          }).once("error", function(err) {
            if (log.isLevelEnabled("error")) {
              log.runLog("error", methodName, "get response stream error [" + headerTostring(err) + "]");
            }
            bc(err, null);
          });
          serverback.once("error", function(err) {
            stream.end();
            if (log.isLevelEnabled("error")) {
              log.runLog("error", methodName, "get response stream error [" + headerTostring(err) + "]");
            }
            bc(err, null);
          }).once("end", function() {
            stream.end();
            that.contrustCommonMsg(opt, obj, headers, methodName, signatureContext);
            if (log.isLevelEnabled("debug")) {
              log.runLog("debug", methodName, "exec interface " + methodName + " finish, Status:" + opt["CommonMsg"]["Status"] + ", Code: ,Message: ");
            }
          }).pipe(stream);
          return;
        }
        if ("data" in model && saveAsStream) {
          if (progressCallback) {
            progressListener = function(data) {
              getCount += data.length;
              progressCallback(getCount, objectTotalSize, ((/* @__PURE__ */ new Date()).getTime() - writeStart) / 1e3, data);
            };
            serverback.on("data", progressListener);
          }
          that.contrustCommonMsg(opt, obj, headers, methodName, signatureContext);
          if (log.isLevelEnabled("debug")) {
            let respMsg = "Status: " + opt.CommonMsg.Status + ", headers: " + headerTostring(headers);
            log.runLog("debug", methodName, respMsg);
          }
          for (let key in obj) {
            if (obj[key].location !== "body") {
              continue;
            }
            opt.InterfaceResult[key] = serverback;
            break;
          }
          return doLog();
        }
      }
      let body = [];
      serverback.on("data", function(data) {
        body.push(data);
      }).once("error", function(err) {
        if (log.isLevelEnabled("error")) {
          log.runLog("error", methodName, "get response stream error [" + headerTostring(err) + "]");
        }
        bc(err, null);
      }).once("end", function() {
        body = Buffer.concat(body);
        if (serverback.statusCode < 300) {
          if (log.isLevelEnabled("debug")) {
            let respMsg = "Status: " + opt.CommonMsg.Status + ", headers: " + headerTostring(headers);
            if (body.length > 0) {
              respMsg += "body length: " + body.length;
              log.runLog("debug", methodName, "response body length:" + body.length);
            }
            log.runLog("debug", methodName, respMsg);
          }
          that.contrustCommonMsg(opt, obj, headers, methodName, signatureContext);
          if (body.length > 0 && "data" in model) {
            if (model.data.type === "xml") {
              return makeObjFromXml(body, methodName, log, function(err, result) {
                if (err) {
                  if (log.isLevelEnabled("error")) {
                    log.runLog("error", methodName, "change xml to json err [" + headerTostring(err) + "]");
                  }
                  return bc(err, null);
                }
                let tempResult = result;
                if (model.data.xmlRoot && model.data.xmlRoot in tempResult) {
                  tempResult = result[model.data.xmlRoot];
                }
                let ifRootXMlDecode = tempResult.EncodingType ? true : false;
                if (isObject(tempResult)) {
                  for (let key in obj) {
                    if (obj[key].location === "xml") {
                      opt.InterfaceResult[key] = that.jsonToObject(obj, tempResult, key, ifRootXMlDecode)[key];
                    }
                  }
                }
                doLog();
              });
            }
            if (model.data.type === "body") {
              for (let key in obj) {
                if (obj[key].location === "body") {
                  opt.InterfaceResult[key] = body.toString("utf8");
                  break;
                }
              }
            }
          }
          return doLog();
        }
        if (log.isLevelEnabled("debug")) {
          let respMsg = "Status: " + opt.CommonMsg.Status + ", headers: " + headerTostring(headers);
          if (body.length > 0) {
            respMsg += "body: " + body;
            log.runLog("debug", methodName, "response body:" + body);
          }
          log.runLog("debug", methodName, respMsg);
        }
        opt.CommonMsg.RequestId = headers[signatureContext.headerPrefix + "request-id"];
        opt.CommonMsg.Id2 = headers[signatureContext.headerPrefix + "id2"];
        opt.CommonMsg.Indicator = headers["x-reserved-indicator"];
        if (log.isLevelEnabled("error")) {
          log.runLog("error", methodName, "request error with http status code:" + serverback.statusCode);
        }
        if (log.isLevelEnabled("info")) {
          log.runLog("info", methodName, "request finished with request id:" + opt.CommonMsg.RequestId);
        }
        if (body.length === 0) {
          return doLog();
        }
        return makeObjFromXml(body, methodName, log, function(err, re) {
          if (err) {
            try {
              let jsonResult = JSON.parse(body.toString("utf8"));
              if (jsonResult) {
                let errObj = jsonResult.error || jsonResult;
                opt.CommonMsg.Code = errObj.code || errObj.Code || "";
                opt.CommonMsg.Message = errObj.message || errObj.Message || "";
                if (log.isLevelEnabled("error")) {
                  log.runLog("error", methodName, "request error with error code:" + opt.CommonMsg.Code + ", error message:" + opt.CommonMsg.Message);
                }
                return doLog();
              }
            } catch (e) {
            }
            if (log.isLevelEnabled("error")) {
              log.runLog("error", methodName, "change xml to json err [" + headerTostring(err) + "]");
            }
            opt.CommonMsg.Message = err.message;
          } else if (re && "Error" in re) {
            let errMsg = re.Error;
            opt.CommonMsg.Code = errMsg.Code;
            opt.CommonMsg.Message = errMsg.Message;
            opt.CommonMsg.HostId = errMsg.HostId;
            if (errMsg.RequestId) {
              opt.CommonMsg.RequestId = errMsg.RequestId;
            }
            if (log.isLevelEnabled("error")) {
              log.runLog("error", methodName, "request error with error code:" + opt.CommonMsg.Code + ", error message:" + opt.CommonMsg.Message + ", request id:" + opt.CommonMsg.RequestId);
            }
          }
          doLog();
        });
      });
    };
    function isMatchingPattern(host, pattern) {
      const regex = new RegExp(pattern.replace(/\*/g, ".*"), "i");
      return regex.test(host);
    }
    function getValidStringInKb(str) {
      const byte = new TextEncoder().encode(str).length;
      const kb = byte / 1024;
      return kb;
    }
    function checkCustomDomainCertificateParams(params, log, methodName, opt) {
      if (!params.Name || typeof params.Name !== "string") {
        opt.err = !params.Name ? "Name should be defined!" : "Name should be string!";
        if (log.isLevelEnabled("warn")) {
          log.runLog("warn", methodName, opt.err);
        }
        return opt;
      }
      if (params.Name.length < 3 || params.Name.length > 63) {
        opt.err = "The length of the Name should be between 3 and 63!";
        if (log.isLevelEnabled("warn")) {
          log.runLog("warn", methodName, opt.err);
        }
        return opt;
      }
      if (params.CertificateId !== void 0) {
        if (typeof params.CertificateId !== "string") {
          opt.err = "CertificateId should be string!";
          if (log.isLevelEnabled("warn")) {
            log.runLog("warn", methodName, opt.err);
          }
          return opt;
        }
        if (params.CertificateId.length !== 16) {
          opt.err = "The length of the CertificateId should be exactly 16!";
          if (log.isLevelEnabled("warn")) {
            log.runLog("warn", methodName, opt.err);
          }
          return opt;
        }
      }
      if (!params.Certificate || typeof params.Certificate !== "string") {
        opt.err = !params.Certificate ? "Certificate should be defined!" : "Certificate should be string!";
        if (log.isLevelEnabled("warn")) {
          log.runLog("warn", methodName, opt.err);
        }
        return opt;
      }
      if (params.CertificateChain !== void 0) {
        if (typeof params.CertificateChain !== "string") {
          opt.err = "CertificateChain should be string!";
          if (log.isLevelEnabled("warn")) {
            log.runLog("warn", methodName, opt.err);
          }
          return opt;
        }
      }
      if (!params.PrivateKey || typeof params.PrivateKey !== "string") {
        opt.err = !params.PrivateKey ? "PrivateKey should be defined!" : "PrivateKey should be string!";
        if (log.isLevelEnabled("warn")) {
          log.runLog("warn", methodName, opt.err);
        }
        return opt;
      }
    }
    Utils.prototype.shouldUseProxy = function(requestUrl) {
      if (this.noProxyList.length === 0) {
        return true;
      }
      return !this.noProxyList.some((pattern) => isMatchingPattern(requestUrl, pattern));
    };
    Utils.prototype.makeRequest = async function(methodName, opt, retryCount, bc) {
      if (this.is_shadow_client) {
        try {
          await this.waitForCloudAllianceGetsReady();
          await this.checkKeysExpiredAndRefresh();
        } catch (error) {
          return bc(error);
        }
      }
      let log = this.log;
      let body = opt.xml;
      let readable = body instanceof streamLib.Readable;
      let signatureContext = opt.signatureContext || this.signatureContext;
      let nowDate = /* @__PURE__ */ new Date();
      opt.headers.Date = nowDate.toUTCString();
      delete opt.headers.Authorization;
      let ex = opt.headers;
      let path2 = (opt.requestUri ? opt.requestUri : opt.uri) + opt.urlPath;
      let method = opt.method;
      if (methodName === customDomainCertificateMethod && opt.xml !== void 0) {
        if (getValidStringInKb(opt.xml) > 40) {
          const err = "Total XML body of Certificate should be equal or less than 40KB!";
          if (log.isLevelEnabled("warn")) {
            log.runLog("warn", methodName, err);
          }
          return bc(err);
        }
      }
      if (this.ak && this.sk && methodName !== negotiateMethod) {
        if (this.securityToken) {
          opt.headers[signatureContext.headerPrefix + "security-token"] = this.securityToken;
        }
        if (signatureContext.signature === "v4") {
          this.v4Auth(opt, methodName, signatureContext);
        } else {
          this.doAuth(opt, methodName, signatureContext);
        }
      }
      ex["User-Agent"] = this.userAgent;
      if (log.isLevelEnabled("info")) {
        log.runLog("info", methodName, "prepare request parameters ok, then start to send request to service");
      }
      if (log.isLevelEnabled("debug")) {
        let header_msg = {};
        for (let key in ex) {
          if ({}.hasOwnProperty.call(ex, key)) {
            header_msg[key] = ex[key];
          }
        }
        header_msg.Authorization = "****";
        if (header_msg[signatureContext.stsToken]) {
          header_msg[signatureContext.stsToken] = "****";
        }
        let msg = "method:" + method + ", path:" + path2 + "headers:" + headerTostring(header_msg);
        if (body && !readable) {
          msg += "body:" + body;
        }
        log.runLog("debug", methodName, "request msg:" + msg);
      }
      let ca = null;
      if (this.sslVerify && this.sslVerify !== true && fs2.existsSync(String(this.sslVerify))) {
        ca = fs2.readFileSync(String(this.sslVerify));
      }
      let reopt = {
        method,
        host: ex.Host,
        port: opt.port || this.port,
        path: path2,
        ca,
        rejectUnauthorized: this.sslVerify || false,
        headers: ex,
        highWaterMark: opt.$highWaterMark || null
      };
      if (this.verifyHostName === false) {
        reopt.checkServerIdentity = function(host, cert) {
          return void 0;
        };
      }
      let requestPath = reopt.host + ":" + reopt.port + reopt.path;
      let start = nowDate.getTime();
      let _isSecure = opt.protocol ? opt.protocol.toLowerCase().indexOf("https") === 0 : this.isSecure;
      reopt.agent = _isSecure ? this.httpsAgent : this.httpAgent;
      if (!this.shouldUseProxy(reopt.host) && reopt.agent.proxyUri) {
        reopt.agent = null;
      }
      let _http = _isSecure ? httpsLib : httpLib;
      if (this.thirdHttpLib) {
        _http = this.thirdHttpLib;
      }
      let req = _http.request(reopt);
      if (opt.$requestHook) {
        opt.$requestHook(req);
      }
      let that = this;
      let progressListener;
      let errorListener;
      let doAbort = function() {
        if (body && body instanceof streamLib.Readable) {
          if (progressListener) {
            body.removeListener("data", progressListener);
          }
          if (errorListener) {
            body.removeListener("error", errorListener);
          }
          body.destroy();
        }
      };
      if (!this.thirdHttpLib) {
        req.setNoDelay(true);
        req.setTimeout(this.timeout * 1e3, function() {
          doAbort();
          bc(new TimedOutError(ex.Host));
        });
      }
      req.once("response", function(serverback) {
        if (log.isLevelEnabled("info")) {
          log.runLog("info", methodName, "get http response for " + requestPath + " cost " + ((/* @__PURE__ */ new Date()).getTime() - start) + " ms");
        }
        if (opt.$responseHook) {
          opt.$responseHook(serverback);
        }
        that.getRequest(methodName, serverback, opt.dstFile, opt.SaveAsStream, readable, signatureContext, retryCount, doAbort, bc, opt.ProgressCallback);
      }).once("error", function(err) {
        if (log.isLevelEnabled("error")) {
          log.runLog("error", methodName, "Send request to service error [" + headerTostring(err) + "]");
        }
        if (log.isLevelEnabled("info")) {
          log.runLog("info", methodName, "get http response for " + requestPath + " cost " + ((/* @__PURE__ */ new Date()).getTime() - start) + " ms");
        }
        if (!req.aborted) {
          bc(err);
        }
      }).once("abort", function() {
        doAbort();
        bc(new Error("pause"));
      });
      if (log.isLevelEnabled("info")) {
        req.once("socket", function(socket) {
          if (log.isLevelEnabled("debug")) {
            socket.once("connect", function() {
              log.runLog("debug", methodName, "do http connect for " + requestPath + " cost " + ((/* @__PURE__ */ new Date()).getTime() - start) + " ms");
            }).once("lookup", function() {
              log.runLog("debug", methodName, "dns resolve for " + requestPath + " cost " + ((/* @__PURE__ */ new Date()).getTime() - start) + " ms");
            });
          }
          log.runLog("info", methodName, "get tcp socket for " + requestPath + " cost " + ((/* @__PURE__ */ new Date()).getTime() - start) + " ms");
        });
      }
      if (["GET", "HEAD", "OPTIONS"].includes(method)) {
        return req.end();
      }
      let progressCallback = opt.ProgressCallback;
      let writeCount = 0;
      let writeStart = (/* @__PURE__ */ new Date()).getTime();
      if (body) {
        if (!readable) {
          let data = String(body);
          return req.end(data, function() {
            if (progressCallback) {
              progressCallback(data.length, data.length, ((/* @__PURE__ */ new Date()).getTime() - writeStart) / 1e3, data);
            }
          });
        }
        errorListener = function(err) {
          req.removeAllListeners("abort");
          req.abort();
          doAbort();
          if (log.isLevelEnabled("error")) {
            log.runLog("error", methodName, "get temporary keys from cloud alliance error [" + headerTostring(err) + "]");
          }
          bc(err);
        };
        body.once("error", errorListener);
        let contentLength = "ContentLength" in opt ? parseInt(opt.ContentLength, 10) : -1;
        if (contentLength > 0 && body.end === Infinity) {
          body.end = (body.start ? body.start : 0) + contentLength - 1;
        }
        if (progressCallback) {
          progressListener = function(data) {
            writeCount += data.length;
            progressCallback(writeCount, contentLength, ((/* @__PURE__ */ new Date()).getTime() - writeStart) / 1e3, data);
          };
          body.on("data", progressListener);
        }
        if (opt.$pipeHook) {
          return opt.$pipeHook(body, req);
        }
        return body.pipe(req);
      }
      if (!("srcFile" in opt)) {
        return req.end();
      }
      let stream = null;
      let offset = opt.Offset >= 0 ? opt.Offset : 0;
      if ("PartSize" in opt) {
        stream = fs2.createReadStream(opt.srcFile, { start: offset, end: offset + Math.max(parseInt(opt.PartSize, 10) - 1, 0) });
      } else if ("ContentLength" in opt) {
        stream = fs2.createReadStream(opt.srcFile, { start: offset, end: offset + Math.max(parseInt(opt.ContentLength, 10) - 1, 0) });
      }
      if (!stream) {
        stream = fs2.createReadStream(opt.srcFile);
      }
      body = stream;
      if (progressCallback) {
        let fileSize = fs2.statSync(opt.srcFile).size;
        progressListener = function(data) {
          writeCount += data.length;
          progressCallback(writeCount, fileSize, ((/* @__PURE__ */ new Date()).getTime() - writeStart) / 1e3);
        };
        stream.on("data", progressListener);
      }
      errorListener = function(err) {
        req.removeAllListeners("abort");
        req.abort();
        doAbort();
        if (log.isLevelEnabled("error")) {
          log.runLog("error", methodName, "get temporary keys from cloud alliance error [" + headerTostring(err) + "]");
        }
        bc(err);
      };
      stream.once("error", errorListener);
      if (opt.$pipeHook) {
        return opt.$pipeHook(stream, req);
      }
      stream.pipe(req);
    };
    Utils.prototype.bufMD5 = function(buf) {
      return crypto.createHash("md5").update(buf).digest("base64");
    };
    Utils.prototype.fileMD5 = function(filePath, bc) {
      let stream = fs2.createReadStream(filePath);
      let sha = crypto.createHash("md5");
      sha.on("finish", () => {
        bc(null, sha.digest("base64"));
      });
      stream.on("error", function(err) {
        sha.destroy();
        bc(err);
      }).on("data", function(data) {
        sha.update(data);
      }).on("end", function() {
        sha.end();
      });
    };
    Utils.prototype.createSignedUrlSync = function(param) {
      return this.signatureContext.signature === "v4" ? this.createV4SignedUrlSync(param) : this.createV2SignedUrlSync(param);
    };
    Utils.prototype.createV2SignedUrlSync = function(param) {
      param = param || {};
      let method = param.Method ? String(param.Method) : "GET";
      let bucketName = param.Bucket ? String(param.Bucket) : null;
      let objectKey = param.Key ? String(param.Key) : null;
      let specialParam = param.SpecialParam ? String(param.SpecialParam) : null;
      if (this.signatureContext.signature === "obs" && specialParam === "storagePolicy") {
        specialParam = "storageClass";
      } else if (this.signatureContext.signature === "v2" && specialParam === "storageClass") {
        specialParam = "storagePolicy";
      }
      let policy = param.Policy ? Buffer.from(String(param.Policy), "utf8").toString("base64") : null;
      let prefix = param.Prefix ? String(param.Prefix) : null;
      let expires = param.Expires ? parseInt(param.Expires, 10) : 300;
      let headers = {};
      if (param.Headers && param.Headers instanceof Object && !(param.Headers instanceof Array)) {
        for (let key in param.Headers) {
          if ({}.hasOwnProperty.call(param.Headers, key)) {
            headers[key] = param.Headers[key];
          }
        }
      }
      let queryParams = {};
      if (param.QueryParams && param.QueryParams instanceof Object && !(param.QueryParams instanceof Array)) {
        for (let key in param.QueryParams) {
          if ({}.hasOwnProperty.call(param.QueryParams, key)) {
            queryParams[key] = param.QueryParams[key];
          }
        }
      }
      if (this.securityToken && !queryParams[this.signatureContext.headerPrefix + "security-token"]) {
        queryParams[this.signatureContext.headerPrefix + "security-token"] = this.securityToken;
      }
      let isShareFolder = policy && prefix;
      let result = "";
      let resource = "";
      let host = this.server;
      if (this.isCname) {
        resource += "/" + host + "/";
      } else if (bucketName) {
        resource += "/" + bucketName;
        if (this.pathStyle) {
          result += "/" + bucketName;
        } else {
          host = bucketName + "." + host;
          resource += "/";
        }
      }
      headers.Host = host;
      if (objectKey) {
        objectKey = encodeURIWithSafe(objectKey, "/");
        result += "/" + objectKey;
        if (resource.lastIndexOf("/") !== resource.length - 1) {
          resource += "/";
        }
        resource += objectKey;
      }
      if (resource === "") {
        resource = "/";
      }
      result += "?";
      if (specialParam) {
        queryParams[specialParam] = "";
      }
      if (this.signatureContext.signature === "v2") {
        queryParams.AWSAccessKeyId = this.ak;
      } else {
        queryParams.AccessKeyId = this.ak;
      }
      if (expires < 0) {
        expires = 300;
      }
      expires = parseInt((/* @__PURE__ */ new Date()).getTime() / 1e3, 10) + expires;
      if (isShareFolder) {
        queryParams.Policy = policy;
        queryParams.prefix = prefix;
      } else {
        queryParams.Expires = String(expires);
      }
      let interestHeaders = {};
      for (let name in headers) {
        if ({}.hasOwnProperty.call(headers, name)) {
          let key = String(name).toLowerCase();
          if (key === "content-type" || key === "content-md5" || key.length > this.signatureContext.headerPrefix.length && key.slice(0, this.signatureContext.headerPrefix.length) === this.signatureContext.headerPrefix) {
            interestHeaders[key] = headers[name];
          }
        }
      }
      let queryParamsKeys = [];
      for (let key in queryParams) {
        if ({}.hasOwnProperty.call(queryParams, key)) {
          queryParamsKeys.push(key);
        }
      }
      queryParamsKeys.sort();
      let flag = false;
      let _resource = [];
      let safeKey = isShareFolder ? "" : "/";
      for (let i2 = 0; i2 < queryParamsKeys.length; i2++) {
        let key = queryParamsKeys[i2];
        let val = queryParams[key];
        key = encodeURIWithSafe(key, safeKey);
        val = encodeURIWithSafe(val, safeKey);
        result += key;
        if (val) {
          result += "=" + val;
        }
        result += "&";
        if (isShareFolder && key.toLocaleLowerCase() === "policy") {
          continue;
        }
        if (allowedResourceParameterNames.indexOf(key.toLowerCase()) >= 0 || key.toLowerCase().indexOf(this.signatureContext.headerPrefix) === 0) {
          flag = true;
          let _val = val ? key + "=" + decodeURIComponent(val) : key;
          _resource.push(_val);
        }
      }
      _resource = _resource.join("&");
      if (flag) {
        _resource = "?" + _resource;
      }
      resource += _resource;
      let stringToSign = [method];
      stringToSign.push("\n");
      if ("content-md5" in interestHeaders) {
        stringToSign.push(interestHeaders["content-md5"]);
      }
      stringToSign.push("\n");
      if ("content-type" in interestHeaders) {
        stringToSign.push(interestHeaders["content-type"]);
      }
      stringToSign.push("\n");
      if (isShareFolder) {
        stringToSign.push(policy);
      } else {
        stringToSign.push(String(expires));
      }
      stringToSign.push("\n");
      let temp = [];
      let i = 0;
      for (let key in interestHeaders) {
        if ({}.hasOwnProperty.call(interestHeaders, key)) {
          if (key.length > this.signatureContext.headerPrefix.length && key.slice(0, this.signatureContext.headerPrefix.length) === this.signatureContext.headerPrefix) {
            temp[i++] = key;
          }
        }
      }
      temp = temp.sort();
      for (let j = 0; j < temp.length; j++) {
        stringToSign.push(temp[j]);
        stringToSign.push(":");
        stringToSign.push(interestHeaders[temp[j]]);
        stringToSign.push("\n");
      }
      if (!isShareFolder) {
        stringToSign.push(resource);
      } else {
        stringToSign.push(_resource);
      }
      let hmac = crypto.createHmac("sha1", this.sk);
      hmac.update(stringToSign.join(""));
      if (policy && prefix) {
        result += "Signature=" + encodeURIWithSafe(hmac.digest("base64"));
      } else {
        result += "Signature=" + encodeURIWithSafe(hmac.digest("base64"), "/");
      }
      return {
        ActualSignedRequestHeaders: headers,
        SignedUrl: (this.isSecure ? "https" : "http") + "://" + host + ":" + this.port + result
      };
    };
    Utils.prototype.createV4SignedUrlSync = function(param) {
      param = param || {};
      let method = param.Method ? String(param.Method) : "GET";
      let bucketName = param.Bucket ? String(param.Bucket) : null;
      let objectKey = param.Key ? String(param.Key) : null;
      let specialParam = param.SpecialParam ? String(param.SpecialParam) : null;
      if (specialParam === "storageClass") {
        specialParam = "storagePolicy";
      }
      let expires = param.Expires ? parseInt(param.Expires, 10) : 300;
      let headers = {};
      if (param.Headers && param.Headers instanceof Object && !(param.Headers instanceof Array)) {
        for (let key in param.Headers) {
          if ({}.hasOwnProperty.call(param.Headers, key)) {
            headers[key] = param.Headers[key];
          }
        }
      }
      let queryParams = {};
      if (param.QueryParams && param.QueryParams instanceof Object && !(param.QueryParams instanceof Array)) {
        for (let key in param.QueryParams) {
          if ({}.hasOwnProperty.call(param.QueryParams, key)) {
            queryParams[key] = param.QueryParams[key];
          }
        }
      }
      if (this.securityToken && !queryParams[this.signatureContext.headerPrefix + "security-token"]) {
        queryParams[this.signatureContext.headerPrefix + "security-token"] = this.securityToken;
      }
      let result = "";
      let resource = "";
      let host = this.server;
      if (bucketName) {
        if (this.pathStyle) {
          result += "/" + bucketName;
          resource += "/" + bucketName;
        } else {
          host = bucketName + "." + host;
        }
      }
      if (objectKey) {
        objectKey = encodeURIWithSafe(objectKey, "/");
        result += "/" + objectKey;
        resource += "/" + objectKey;
      }
      if (resource === "") {
        resource = "/";
      }
      result += "?";
      if (specialParam) {
        queryParams[specialParam] = "";
      }
      if (expires < 0) {
        expires = 300;
      }
      let utcDateStr = headers.date || headers.Date || (/* @__PURE__ */ new Date()).toUTCString();
      let dates = getDates(utcDateStr);
      let shortDate = dates[0];
      let longDate = dates[1];
      headers.Host = host + (this.port === 80 || this.port === 443 ? "" : ":" + this.port);
      queryParams["X-Amz-Algorithm"] = "AWS4-HMAC-SHA256";
      queryParams["X-Amz-Credential"] = this.ak + "/" + shortDate + "/" + this.region + "/s3/aws4_request";
      queryParams["X-Amz-Date"] = longDate;
      queryParams["X-Amz-Expires"] = String(expires);
      let signedAndCanonicalHeaders = getSignedAndCanonicalHeaders(headers);
      queryParams["X-Amz-SignedHeaders"] = signedAndCanonicalHeaders[0];
      let _queryParams = {};
      let queryParamsKeys = [];
      for (let key in queryParams) {
        if ({}.hasOwnProperty.call(queryParams, key)) {
          let val = queryParams[key];
          key = encodeURIWithSafe(key, "/");
          val = encodeURIWithSafe(val);
          _queryParams[key] = val;
          queryParamsKeys.push(key);
          result += key;
          if (val) {
            result += "=" + val;
          }
          result += "&";
        }
      }
      let canonicalQueryString = "";
      queryParamsKeys.sort();
      for (let i = 0; i < queryParamsKeys.length; ) {
        canonicalQueryString += queryParamsKeys[i] + "=" + _queryParams[queryParamsKeys[i]];
        if (++i !== queryParamsKeys.length) {
          canonicalQueryString += "&";
        }
      }
      let canonicalRequest = method + "\n";
      canonicalRequest += resource + "\n";
      canonicalRequest += canonicalQueryString + "\n";
      canonicalRequest += signedAndCanonicalHeaders[1] + "\n";
      canonicalRequest += signedAndCanonicalHeaders[0] + "\n";
      canonicalRequest += UNSIGNED_PAYLOAD;
      let signature = getV4Signature(shortDate, longDate, this.sk, this.region, canonicalRequest);
      result += "X-Amz-Signature=" + encodeURIWithSafe(signature);
      return {
        ActualSignedRequestHeaders: headers,
        SignedUrl: (this.isSecure ? "https" : "http") + "://" + host + ":" + this.port + result
      };
    };
    Utils.prototype.createPostSignatureSync = function(param) {
      if (this.signatureContext.signature === "v4") {
        return this.createV4PostSignatureSync(param);
      }
      param = param || {};
      let bucketName = param.Bucket ? String(param.Bucket) : null;
      let objectKey = param.Key ? String(param.Key) : null;
      let expires = param.Expires ? parseInt(param.Expires, 10) : 300;
      let formParams = {};
      if (param.FormParams && param.FormParams instanceof Object && !(param.FormParams instanceof Array)) {
        for (let key in param.FormParams) {
          if ({}.hasOwnProperty.call(param.FormParams, key)) {
            formParams[key] = param.FormParams[key];
          }
        }
      }
      if (this.securityToken && !formParams[this.signatureContext.headerPrefix + "security-token"]) {
        formParams[this.signatureContext.headerPrefix + "security-token"] = this.securityToken;
      }
      let expireDate = /* @__PURE__ */ new Date();
      expireDate.setTime(parseInt((/* @__PURE__ */ new Date()).getTime(), 10) + expires * 1e3);
      expireDate = getExpireDate(expireDate.toUTCString());
      if (bucketName) {
        formParams.bucket = bucketName;
      }
      if (objectKey) {
        formParams.key = objectKey;
      }
      let policy = [];
      policy.push('{"expiration":"');
      policy.push(expireDate);
      policy.push('", "conditions":[');
      let matchAnyBucket = true;
      let matchAnyKey = true;
      let conditionAllowKeys = ["acl", "bucket", "key", "success_action_redirect", "redirect", "success_action_status"];
      for (let key in formParams) {
        if ({}.hasOwnProperty.call(formParams, key)) {
          if (!key) {
            continue;
          }
          let val = formParams[key];
          key = String(key).toLowerCase();
          if (key === "bucket") {
            matchAnyBucket = false;
          } else if (key === "key") {
            matchAnyKey = false;
          }
          if (allowedResponseHttpHeaderMetadataNames.indexOf(key) < 0 && conditionAllowKeys.indexOf(key) < 0 && key.indexOf(this.signatureContext.headerPrefix) !== 0) {
            continue;
          }
          policy.push('{"');
          policy.push(key);
          policy.push('":"');
          policy.push(val !== null ? String(val) : "");
          policy.push('"},');
        }
      }
      if (matchAnyBucket) {
        policy.push('["starts-with", "$bucket", ""],');
      }
      if (matchAnyKey) {
        policy.push('["starts-with", "$key", ""],');
      }
      let originPolicy = policy.join("").replace(/,$/, "") + "]}";
      policy = Buffer.from(originPolicy, "utf8").toString("base64");
      let signature = crypto.createHmac("sha1", this.sk).update(policy).digest("base64");
      return {
        OriginPolicy: originPolicy,
        Policy: policy,
        Signature: signature,
        Token: this.ak + ":" + signature + ":" + policy
      };
    };
    Utils.prototype.createV4PostSignatureSync = function(param) {
      param = param || {};
      let bucketName = param.Bucket ? String(param.Bucket) : null;
      let objectKey = param.Key ? String(param.Key) : null;
      let expires = param.Expires ? parseInt(param.Expires, 10) : 300;
      let formParams = {};
      if (param.FormParams && param.FormParams instanceof Object && !(param.FormParams instanceof Array)) {
        for (let key in param.FormParams) {
          if ({}.hasOwnProperty.call(param.FormParams, key)) {
            formParams[key] = param.FormParams[key];
          }
        }
      }
      if (this.securityToken && !formParams[this.signatureContext.headerPrefix + "security-token"]) {
        formParams[this.signatureContext.headerPrefix + "security-token"] = this.securityToken;
      }
      let utcDateStr = (/* @__PURE__ */ new Date()).toUTCString();
      let dates = getDates(utcDateStr);
      let shortDate = dates[0];
      let longDate = dates[1];
      let credential = this.ak + "/" + shortDate + "/" + this.region + "/s3/aws4_request";
      let expireDate = /* @__PURE__ */ new Date();
      expireDate.setTime(parseInt((/* @__PURE__ */ new Date()).getTime(), 10) + expires * 1e3);
      expireDate = getExpireDate(expireDate.toUTCString());
      formParams["X-Amz-Algorithm"] = "AWS4-HMAC-SHA256";
      formParams["X-Amz-Date"] = longDate;
      formParams["X-Amz-Credential"] = credential;
      if (bucketName) {
        formParams.bucket = bucketName;
      }
      if (objectKey) {
        formParams.key = objectKey;
      }
      let policy = [];
      policy.push('{"expiration":"');
      policy.push(expireDate);
      policy.push('", "conditions":[');
      let matchAnyBucket = true;
      let matchAnyKey = true;
      let conditionAllowKeys = ["acl", "bucket", "key", "success_action_redirect", "redirect", "success_action_status"];
      for (let key in formParams) {
        if (!{}.hasOwnProperty.call(formParams, key)) {
          continue;
        }
        if (!key) {
          continue;
        }
        let val = formParams[key];
        key = String(key).toLowerCase();
        if (key === "bucket") {
          matchAnyBucket = false;
        } else if (key === "key") {
          matchAnyKey = false;
        }
        if (allowedResponseHttpHeaderMetadataNames.indexOf(key) < 0 && conditionAllowKeys.indexOf(key) < 0 && key.indexOf(this.signatureContext.headerPrefix) !== 0) {
          continue;
        }
        policy.push('{"');
        policy.push(key);
        policy.push('":"');
        policy.push(val !== null ? String(val) : "");
        policy.push('"},');
      }
      if (matchAnyBucket) {
        policy.push('["starts-with", "$bucket", ""],');
      }
      if (matchAnyKey) {
        policy.push('["starts-with", "$key", ""],');
      }
      policy.push("]}");
      let originPolicy = policy.join("");
      policy = Buffer.from(originPolicy, "utf8").toString("base64");
      let signature = createV4Signature(shortDate, this.sk, this.region, policy);
      return {
        OriginPolicy: originPolicy,
        Policy: policy,
        Algorithm: formParams["X-Amz-Algorithm"],
        Credential: formParams["X-Amz-Credential"],
        Date: formParams["X-Amz-Date"],
        Signature: signature
      };
    };
    module2.exports = Utils;
  }
});

// node_modules/ms/index.js
var require_ms = __commonJS({
  "node_modules/ms/index.js"(exports2, module2) {
    var s = 1e3;
    var m = s * 60;
    var h = m * 60;
    var d = h * 24;
    var w = d * 7;
    var y = d * 365.25;
    module2.exports = function(val, options) {
      options = options || {};
      var type = typeof val;
      if (type === "string" && val.length > 0) {
        return parse(val);
      } else if (type === "number" && isFinite(val)) {
        return options.long ? fmtLong(val) : fmtShort(val);
      }
      throw new Error(
        "val is not a non-empty string or a valid number. val=" + JSON.stringify(val)
      );
    };
    function parse(str) {
      str = String(str);
      if (str.length > 100) {
        return;
      }
      var match = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(
        str
      );
      if (!match) {
        return;
      }
      var n = parseFloat(match[1]);
      var type = (match[2] || "ms").toLowerCase();
      switch (type) {
        case "years":
        case "year":
        case "yrs":
        case "yr":
        case "y":
          return n * y;
        case "weeks":
        case "week":
        case "w":
          return n * w;
        case "days":
        case "day":
        case "d":
          return n * d;
        case "hours":
        case "hour":
        case "hrs":
        case "hr":
        case "h":
          return n * h;
        case "minutes":
        case "minute":
        case "mins":
        case "min":
        case "m":
          return n * m;
        case "seconds":
        case "second":
        case "secs":
        case "sec":
        case "s":
          return n * s;
        case "milliseconds":
        case "millisecond":
        case "msecs":
        case "msec":
        case "ms":
          return n;
        default:
          return void 0;
      }
    }
    function fmtShort(ms) {
      var msAbs = Math.abs(ms);
      if (msAbs >= d) {
        return Math.round(ms / d) + "d";
      }
      if (msAbs >= h) {
        return Math.round(ms / h) + "h";
      }
      if (msAbs >= m) {
        return Math.round(ms / m) + "m";
      }
      if (msAbs >= s) {
        return Math.round(ms / s) + "s";
      }
      return ms + "ms";
    }
    function fmtLong(ms) {
      var msAbs = Math.abs(ms);
      if (msAbs >= d) {
        return plural(ms, msAbs, d, "day");
      }
      if (msAbs >= h) {
        return plural(ms, msAbs, h, "hour");
      }
      if (msAbs >= m) {
        return plural(ms, msAbs, m, "minute");
      }
      if (msAbs >= s) {
        return plural(ms, msAbs, s, "second");
      }
      return ms + " ms";
    }
    function plural(ms, msAbs, n, name) {
      var isPlural = msAbs >= n * 1.5;
      return Math.round(ms / n) + " " + name + (isPlural ? "s" : "");
    }
  }
});

// node_modules/debug/src/common.js
var require_common = __commonJS({
  "node_modules/debug/src/common.js"(exports2, module2) {
    function setup(env) {
      createDebug.debug = createDebug;
      createDebug.default = createDebug;
      createDebug.coerce = coerce;
      createDebug.disable = disable;
      createDebug.enable = enable;
      createDebug.enabled = enabled;
      createDebug.humanize = require_ms();
      createDebug.destroy = destroy;
      Object.keys(env).forEach((key) => {
        createDebug[key] = env[key];
      });
      createDebug.names = [];
      createDebug.skips = [];
      createDebug.formatters = {};
      function selectColor(namespace) {
        let hash = 0;
        for (let i = 0; i < namespace.length; i++) {
          hash = (hash << 5) - hash + namespace.charCodeAt(i);
          hash |= 0;
        }
        return createDebug.colors[Math.abs(hash) % createDebug.colors.length];
      }
      createDebug.selectColor = selectColor;
      function createDebug(namespace) {
        let prevTime;
        let enableOverride = null;
        let namespacesCache;
        let enabledCache;
        function debug(...args) {
          if (!debug.enabled) {
            return;
          }
          const self = debug;
          const curr = Number(/* @__PURE__ */ new Date());
          const ms = curr - (prevTime || curr);
          self.diff = ms;
          self.prev = prevTime;
          self.curr = curr;
          prevTime = curr;
          args[0] = createDebug.coerce(args[0]);
          if (typeof args[0] !== "string") {
            args.unshift("%O");
          }
          let index = 0;
          args[0] = args[0].replace(/%([a-zA-Z%])/g, (match, format) => {
            if (match === "%%") {
              return "%";
            }
            index++;
            const formatter = createDebug.formatters[format];
            if (typeof formatter === "function") {
              const val = args[index];
              match = formatter.call(self, val);
              args.splice(index, 1);
              index--;
            }
            return match;
          });
          createDebug.formatArgs.call(self, args);
          const logFn = self.log || createDebug.log;
          logFn.apply(self, args);
        }
        debug.namespace = namespace;
        debug.useColors = createDebug.useColors();
        debug.color = createDebug.selectColor(namespace);
        debug.extend = extend;
        debug.destroy = createDebug.destroy;
        Object.defineProperty(debug, "enabled", {
          enumerable: true,
          configurable: false,
          get: () => {
            if (enableOverride !== null) {
              return enableOverride;
            }
            if (namespacesCache !== createDebug.namespaces) {
              namespacesCache = createDebug.namespaces;
              enabledCache = createDebug.enabled(namespace);
            }
            return enabledCache;
          },
          set: (v) => {
            enableOverride = v;
          }
        });
        if (typeof createDebug.init === "function") {
          createDebug.init(debug);
        }
        return debug;
      }
      function extend(namespace, delimiter) {
        const newDebug = createDebug(this.namespace + (typeof delimiter === "undefined" ? ":" : delimiter) + namespace);
        newDebug.log = this.log;
        return newDebug;
      }
      function enable(namespaces) {
        createDebug.save(namespaces);
        createDebug.namespaces = namespaces;
        createDebug.names = [];
        createDebug.skips = [];
        const split = (typeof namespaces === "string" ? namespaces : "").trim().replace(/\s+/g, ",").split(",").filter(Boolean);
        for (const ns of split) {
          if (ns[0] === "-") {
            createDebug.skips.push(ns.slice(1));
          } else {
            createDebug.names.push(ns);
          }
        }
      }
      function matchesTemplate(search, template) {
        let searchIndex = 0;
        let templateIndex = 0;
        let starIndex = -1;
        let matchIndex = 0;
        while (searchIndex < search.length) {
          if (templateIndex < template.length && (template[templateIndex] === search[searchIndex] || template[templateIndex] === "*")) {
            if (template[templateIndex] === "*") {
              starIndex = templateIndex;
              matchIndex = searchIndex;
              templateIndex++;
            } else {
              searchIndex++;
              templateIndex++;
            }
          } else if (starIndex !== -1) {
            templateIndex = starIndex + 1;
            matchIndex++;
            searchIndex = matchIndex;
          } else {
            return false;
          }
        }
        while (templateIndex < template.length && template[templateIndex] === "*") {
          templateIndex++;
        }
        return templateIndex === template.length;
      }
      function disable() {
        const namespaces = [
          ...createDebug.names,
          ...createDebug.skips.map((namespace) => "-" + namespace)
        ].join(",");
        createDebug.enable("");
        return namespaces;
      }
      function enabled(name) {
        for (const skip of createDebug.skips) {
          if (matchesTemplate(name, skip)) {
            return false;
          }
        }
        for (const ns of createDebug.names) {
          if (matchesTemplate(name, ns)) {
            return true;
          }
        }
        return false;
      }
      function coerce(val) {
        if (val instanceof Error) {
          return val.stack || val.message;
        }
        return val;
      }
      function destroy() {
        console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
      }
      createDebug.enable(createDebug.load());
      return createDebug;
    }
    module2.exports = setup;
  }
});

// node_modules/debug/src/browser.js
var require_browser = __commonJS({
  "node_modules/debug/src/browser.js"(exports2, module2) {
    exports2.formatArgs = formatArgs;
    exports2.save = save;
    exports2.load = load;
    exports2.useColors = useColors;
    exports2.storage = localstorage();
    exports2.destroy = /* @__PURE__ */ (() => {
      let warned = false;
      return () => {
        if (!warned) {
          warned = true;
          console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
        }
      };
    })();
    exports2.colors = [
      "#0000CC",
      "#0000FF",
      "#0033CC",
      "#0033FF",
      "#0066CC",
      "#0066FF",
      "#0099CC",
      "#0099FF",
      "#00CC00",
      "#00CC33",
      "#00CC66",
      "#00CC99",
      "#00CCCC",
      "#00CCFF",
      "#3300CC",
      "#3300FF",
      "#3333CC",
      "#3333FF",
      "#3366CC",
      "#3366FF",
      "#3399CC",
      "#3399FF",
      "#33CC00",
      "#33CC33",
      "#33CC66",
      "#33CC99",
      "#33CCCC",
      "#33CCFF",
      "#6600CC",
      "#6600FF",
      "#6633CC",
      "#6633FF",
      "#66CC00",
      "#66CC33",
      "#9900CC",
      "#9900FF",
      "#9933CC",
      "#9933FF",
      "#99CC00",
      "#99CC33",
      "#CC0000",
      "#CC0033",
      "#CC0066",
      "#CC0099",
      "#CC00CC",
      "#CC00FF",
      "#CC3300",
      "#CC3333",
      "#CC3366",
      "#CC3399",
      "#CC33CC",
      "#CC33FF",
      "#CC6600",
      "#CC6633",
      "#CC9900",
      "#CC9933",
      "#CCCC00",
      "#CCCC33",
      "#FF0000",
      "#FF0033",
      "#FF0066",
      "#FF0099",
      "#FF00CC",
      "#FF00FF",
      "#FF3300",
      "#FF3333",
      "#FF3366",
      "#FF3399",
      "#FF33CC",
      "#FF33FF",
      "#FF6600",
      "#FF6633",
      "#FF9900",
      "#FF9933",
      "#FFCC00",
      "#FFCC33"
    ];
    function useColors() {
      if (typeof window !== "undefined" && window.process && (window.process.type === "renderer" || window.process.__nwjs)) {
        return true;
      }
      if (typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)) {
        return false;
      }
      let m;
      return typeof document !== "undefined" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // Is firebug? http://stackoverflow.com/a/398120/376773
      typeof window !== "undefined" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // Is firefox >= v31?
      // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
      typeof navigator !== "undefined" && navigator.userAgent && (m = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(m[1], 10) >= 31 || // Double check webkit in userAgent just in case we are in a worker
      typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    function formatArgs(args) {
      args[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + args[0] + (this.useColors ? "%c " : " ") + "+" + module2.exports.humanize(this.diff);
      if (!this.useColors) {
        return;
      }
      const c = "color: " + this.color;
      args.splice(1, 0, c, "color: inherit");
      let index = 0;
      let lastC = 0;
      args[0].replace(/%[a-zA-Z%]/g, (match) => {
        if (match === "%%") {
          return;
        }
        index++;
        if (match === "%c") {
          lastC = index;
        }
      });
      args.splice(lastC, 0, c);
    }
    exports2.log = console.debug || console.log || (() => {
    });
    function save(namespaces) {
      try {
        if (namespaces) {
          exports2.storage.setItem("debug", namespaces);
        } else {
          exports2.storage.removeItem("debug");
        }
      } catch (error) {
      }
    }
    function load() {
      let r;
      try {
        r = exports2.storage.getItem("debug") || exports2.storage.getItem("DEBUG");
      } catch (error) {
      }
      if (!r && typeof process !== "undefined" && "env" in process) {
        r = process.env.DEBUG;
      }
      return r;
    }
    function localstorage() {
      try {
        return localStorage;
      } catch (error) {
      }
    }
    module2.exports = require_common()(exports2);
    var { formatters } = module2.exports;
    formatters.j = function(v) {
      try {
        return JSON.stringify(v);
      } catch (error) {
        return "[UnexpectedJSONParseError]: " + error.message;
      }
    };
  }
});

// node_modules/debug/src/node.js
var require_node = __commonJS({
  "node_modules/debug/src/node.js"(exports2, module2) {
    var tty = require("tty");
    var util = require("util");
    exports2.init = init;
    exports2.log = log;
    exports2.formatArgs = formatArgs;
    exports2.save = save;
    exports2.load = load;
    exports2.useColors = useColors;
    exports2.destroy = util.deprecate(
      () => {
      },
      "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."
    );
    exports2.colors = [6, 2, 3, 4, 5, 1];
    try {
      const supportsColor = require("supports-color");
      if (supportsColor && (supportsColor.stderr || supportsColor).level >= 2) {
        exports2.colors = [
          20,
          21,
          26,
          27,
          32,
          33,
          38,
          39,
          40,
          41,
          42,
          43,
          44,
          45,
          56,
          57,
          62,
          63,
          68,
          69,
          74,
          75,
          76,
          77,
          78,
          79,
          80,
          81,
          92,
          93,
          98,
          99,
          112,
          113,
          128,
          129,
          134,
          135,
          148,
          149,
          160,
          161,
          162,
          163,
          164,
          165,
          166,
          167,
          168,
          169,
          170,
          171,
          172,
          173,
          178,
          179,
          184,
          185,
          196,
          197,
          198,
          199,
          200,
          201,
          202,
          203,
          204,
          205,
          206,
          207,
          208,
          209,
          214,
          215,
          220,
          221
        ];
      }
    } catch (error) {
    }
    exports2.inspectOpts = Object.keys(process.env).filter((key) => {
      return /^debug_/i.test(key);
    }).reduce((obj, key) => {
      const prop = key.substring(6).toLowerCase().replace(/_([a-z])/g, (_, k) => {
        return k.toUpperCase();
      });
      let val = process.env[key];
      if (/^(yes|on|true|enabled)$/i.test(val)) {
        val = true;
      } else if (/^(no|off|false|disabled)$/i.test(val)) {
        val = false;
      } else if (val === "null") {
        val = null;
      } else {
        val = Number(val);
      }
      obj[prop] = val;
      return obj;
    }, {});
    function useColors() {
      return "colors" in exports2.inspectOpts ? Boolean(exports2.inspectOpts.colors) : tty.isatty(process.stderr.fd);
    }
    function formatArgs(args) {
      const { namespace: name, useColors: useColors2 } = this;
      if (useColors2) {
        const c = this.color;
        const colorCode = "\x1B[3" + (c < 8 ? c : "8;5;" + c);
        const prefix = `  ${colorCode};1m${name} \x1B[0m`;
        args[0] = prefix + args[0].split("\n").join("\n" + prefix);
        args.push(colorCode + "m+" + module2.exports.humanize(this.diff) + "\x1B[0m");
      } else {
        args[0] = getDate() + name + " " + args[0];
      }
    }
    function getDate() {
      if (exports2.inspectOpts.hideDate) {
        return "";
      }
      return (/* @__PURE__ */ new Date()).toISOString() + " ";
    }
    function log(...args) {
      return process.stderr.write(util.formatWithOptions(exports2.inspectOpts, ...args) + "\n");
    }
    function save(namespaces) {
      if (namespaces) {
        process.env.DEBUG = namespaces;
      } else {
        delete process.env.DEBUG;
      }
    }
    function load() {
      return process.env.DEBUG;
    }
    function init(debug) {
      debug.inspectOpts = {};
      const keys = Object.keys(exports2.inspectOpts);
      for (let i = 0; i < keys.length; i++) {
        debug.inspectOpts[keys[i]] = exports2.inspectOpts[keys[i]];
      }
    }
    module2.exports = require_common()(exports2);
    var { formatters } = module2.exports;
    formatters.o = function(v) {
      this.inspectOpts.colors = this.useColors;
      return util.inspect(v, this.inspectOpts).split("\n").map((str) => str.trim()).join(" ");
    };
    formatters.O = function(v) {
      this.inspectOpts.colors = this.useColors;
      return util.inspect(v, this.inspectOpts);
    };
  }
});

// node_modules/debug/src/index.js
var require_src = __commonJS({
  "node_modules/debug/src/index.js"(exports2, module2) {
    if (typeof process === "undefined" || process.type === "renderer" || process.browser === true || process.__nwjs) {
      module2.exports = require_browser();
    } else {
      module2.exports = require_node();
    }
  }
});

// node_modules/rfdc/index.js
var require_rfdc = __commonJS({
  "node_modules/rfdc/index.js"(exports2, module2) {
    "use strict";
    module2.exports = rfdc;
    function copyBuffer(cur) {
      if (cur instanceof Buffer) {
        return Buffer.from(cur);
      }
      return new cur.constructor(cur.buffer.slice(), cur.byteOffset, cur.length);
    }
    function rfdc(opts) {
      opts = opts || {};
      if (opts.circles) return rfdcCircles(opts);
      const constructorHandlers = /* @__PURE__ */ new Map();
      constructorHandlers.set(Date, (o) => new Date(o));
      constructorHandlers.set(Map, (o, fn) => new Map(cloneArray(Array.from(o), fn)));
      constructorHandlers.set(Set, (o, fn) => new Set(cloneArray(Array.from(o), fn)));
      if (opts.constructorHandlers) {
        for (const handler2 of opts.constructorHandlers) {
          constructorHandlers.set(handler2[0], handler2[1]);
        }
      }
      let handler = null;
      return opts.proto ? cloneProto : clone;
      function cloneArray(a, fn) {
        const keys = Object.keys(a);
        const a2 = new Array(keys.length);
        for (let i = 0; i < keys.length; i++) {
          const k = keys[i];
          const cur = a[k];
          if (typeof cur !== "object" || cur === null) {
            a2[k] = cur;
          } else if (cur.constructor !== Object && (handler = constructorHandlers.get(cur.constructor))) {
            a2[k] = handler(cur, fn);
          } else if (ArrayBuffer.isView(cur)) {
            a2[k] = copyBuffer(cur);
          } else {
            a2[k] = fn(cur);
          }
        }
        return a2;
      }
      function clone(o) {
        if (typeof o !== "object" || o === null) return o;
        if (Array.isArray(o)) return cloneArray(o, clone);
        if (o.constructor !== Object && (handler = constructorHandlers.get(o.constructor))) {
          return handler(o, clone);
        }
        const o2 = {};
        for (const k in o) {
          if (Object.hasOwnProperty.call(o, k) === false) continue;
          const cur = o[k];
          if (typeof cur !== "object" || cur === null) {
            o2[k] = cur;
          } else if (cur.constructor !== Object && (handler = constructorHandlers.get(cur.constructor))) {
            o2[k] = handler(cur, clone);
          } else if (ArrayBuffer.isView(cur)) {
            o2[k] = copyBuffer(cur);
          } else {
            o2[k] = clone(cur);
          }
        }
        return o2;
      }
      function cloneProto(o) {
        if (typeof o !== "object" || o === null) return o;
        if (Array.isArray(o)) return cloneArray(o, cloneProto);
        if (o.constructor !== Object && (handler = constructorHandlers.get(o.constructor))) {
          return handler(o, cloneProto);
        }
        const o2 = {};
        for (const k in o) {
          const cur = o[k];
          if (typeof cur !== "object" || cur === null) {
            o2[k] = cur;
          } else if (cur.constructor !== Object && (handler = constructorHandlers.get(cur.constructor))) {
            o2[k] = handler(cur, cloneProto);
          } else if (ArrayBuffer.isView(cur)) {
            o2[k] = copyBuffer(cur);
          } else {
            o2[k] = cloneProto(cur);
          }
        }
        return o2;
      }
    }
    function rfdcCircles(opts) {
      const refs = [];
      const refsNew = [];
      const constructorHandlers = /* @__PURE__ */ new Map();
      constructorHandlers.set(Date, (o) => new Date(o));
      constructorHandlers.set(Map, (o, fn) => new Map(cloneArray(Array.from(o), fn)));
      constructorHandlers.set(Set, (o, fn) => new Set(cloneArray(Array.from(o), fn)));
      if (opts.constructorHandlers) {
        for (const handler2 of opts.constructorHandlers) {
          constructorHandlers.set(handler2[0], handler2[1]);
        }
      }
      let handler = null;
      return opts.proto ? cloneProto : clone;
      function cloneArray(a, fn) {
        const keys = Object.keys(a);
        const a2 = new Array(keys.length);
        for (let i = 0; i < keys.length; i++) {
          const k = keys[i];
          const cur = a[k];
          if (typeof cur !== "object" || cur === null) {
            a2[k] = cur;
          } else if (cur.constructor !== Object && (handler = constructorHandlers.get(cur.constructor))) {
            a2[k] = handler(cur, fn);
          } else if (ArrayBuffer.isView(cur)) {
            a2[k] = copyBuffer(cur);
          } else {
            const index = refs.indexOf(cur);
            if (index !== -1) {
              a2[k] = refsNew[index];
            } else {
              a2[k] = fn(cur);
            }
          }
        }
        return a2;
      }
      function clone(o) {
        if (typeof o !== "object" || o === null) return o;
        if (Array.isArray(o)) return cloneArray(o, clone);
        if (o.constructor !== Object && (handler = constructorHandlers.get(o.constructor))) {
          return handler(o, clone);
        }
        const o2 = {};
        refs.push(o);
        refsNew.push(o2);
        for (const k in o) {
          if (Object.hasOwnProperty.call(o, k) === false) continue;
          const cur = o[k];
          if (typeof cur !== "object" || cur === null) {
            o2[k] = cur;
          } else if (cur.constructor !== Object && (handler = constructorHandlers.get(cur.constructor))) {
            o2[k] = handler(cur, clone);
          } else if (ArrayBuffer.isView(cur)) {
            o2[k] = copyBuffer(cur);
          } else {
            const i = refs.indexOf(cur);
            if (i !== -1) {
              o2[k] = refsNew[i];
            } else {
              o2[k] = clone(cur);
            }
          }
        }
        refs.pop();
        refsNew.pop();
        return o2;
      }
      function cloneProto(o) {
        if (typeof o !== "object" || o === null) return o;
        if (Array.isArray(o)) return cloneArray(o, cloneProto);
        if (o.constructor !== Object && (handler = constructorHandlers.get(o.constructor))) {
          return handler(o, cloneProto);
        }
        const o2 = {};
        refs.push(o);
        refsNew.push(o2);
        for (const k in o) {
          const cur = o[k];
          if (typeof cur !== "object" || cur === null) {
            o2[k] = cur;
          } else if (cur.constructor !== Object && (handler = constructorHandlers.get(cur.constructor))) {
            o2[k] = handler(cur, cloneProto);
          } else if (ArrayBuffer.isView(cur)) {
            o2[k] = copyBuffer(cur);
          } else {
            const i = refs.indexOf(cur);
            if (i !== -1) {
              o2[k] = refsNew[i];
            } else {
              o2[k] = cloneProto(cur);
            }
          }
        }
        refs.pop();
        refsNew.pop();
        return o2;
      }
    }
  }
});

// node_modules/log4js/lib/configuration.js
var require_configuration = __commonJS({
  "node_modules/log4js/lib/configuration.js"(exports2, module2) {
    var util = require("util");
    var debug = require_src()("log4js:configuration");
    var preProcessingListeners = [];
    var listeners = [];
    var not = (thing) => !thing;
    var anObject = (thing) => thing && typeof thing === "object" && !Array.isArray(thing);
    var validIdentifier = (thing) => /^[A-Za-z][A-Za-z0-9_]*$/g.test(thing);
    var anInteger = (thing) => thing && typeof thing === "number" && Number.isInteger(thing);
    var addListener = (fn) => {
      listeners.push(fn);
      debug(`Added listener, now ${listeners.length} listeners`);
    };
    var addPreProcessingListener = (fn) => {
      preProcessingListeners.push(fn);
      debug(
        `Added pre-processing listener, now ${preProcessingListeners.length} listeners`
      );
    };
    var throwExceptionIf = (config, checks, message) => {
      const tests = Array.isArray(checks) ? checks : [checks];
      tests.forEach((test) => {
        if (test) {
          throw new Error(
            `Problem with log4js configuration: (${util.inspect(config, {
              depth: 5
            })}) - ${message}`
          );
        }
      });
    };
    var configure = (candidate) => {
      debug("New configuration to be validated: ", candidate);
      throwExceptionIf(candidate, not(anObject(candidate)), "must be an object.");
      debug(`Calling pre-processing listeners (${preProcessingListeners.length})`);
      preProcessingListeners.forEach((listener) => listener(candidate));
      debug("Configuration pre-processing finished.");
      debug(`Calling configuration listeners (${listeners.length})`);
      listeners.forEach((listener) => listener(candidate));
      debug("Configuration finished.");
    };
    module2.exports = {
      configure,
      addListener,
      addPreProcessingListener,
      throwExceptionIf,
      anObject,
      anInteger,
      validIdentifier,
      not
    };
  }
});

// node_modules/date-format/lib/index.js
var require_lib = __commonJS({
  "node_modules/date-format/lib/index.js"(exports2, module2) {
    "use strict";
    function padWithZeros(vNumber, width) {
      var numAsString = vNumber.toString();
      while (numAsString.length < width) {
        numAsString = "0" + numAsString;
      }
      return numAsString;
    }
    function addZero(vNumber) {
      return padWithZeros(vNumber, 2);
    }
    function offset(timezoneOffset) {
      var os = Math.abs(timezoneOffset);
      var h = String(Math.floor(os / 60));
      var m = String(os % 60);
      h = ("0" + h).slice(-2);
      m = ("0" + m).slice(-2);
      return timezoneOffset === 0 ? "Z" : (timezoneOffset < 0 ? "+" : "-") + h + ":" + m;
    }
    function asString(format, date) {
      if (typeof format !== "string") {
        date = format;
        format = module2.exports.ISO8601_FORMAT;
      }
      if (!date) {
        date = module2.exports.now();
      }
      var vDay = addZero(date.getDate());
      var vMonth = addZero(date.getMonth() + 1);
      var vYearLong = addZero(date.getFullYear());
      var vYearShort = addZero(vYearLong.substring(2, 4));
      var vYear = format.indexOf("yyyy") > -1 ? vYearLong : vYearShort;
      var vHour = addZero(date.getHours());
      var vMinute = addZero(date.getMinutes());
      var vSecond = addZero(date.getSeconds());
      var vMillisecond = padWithZeros(date.getMilliseconds(), 3);
      var vTimeZone = offset(date.getTimezoneOffset());
      var formatted = format.replace(/dd/g, vDay).replace(/MM/g, vMonth).replace(/y{1,4}/g, vYear).replace(/hh/g, vHour).replace(/mm/g, vMinute).replace(/ss/g, vSecond).replace(/SSS/g, vMillisecond).replace(/O/g, vTimeZone);
      return formatted;
    }
    function setDatePart(date, part, value, local) {
      date["set" + (local ? "" : "UTC") + part](value);
    }
    function extractDateParts(pattern, str, missingValuesDate) {
      var local = pattern.indexOf("O") < 0;
      var monthOverflow = false;
      var matchers = [
        {
          pattern: /y{1,4}/,
          regexp: "\\d{1,4}",
          fn: function(date2, value) {
            setDatePart(date2, "FullYear", value, local);
          }
        },
        {
          pattern: /MM/,
          regexp: "\\d{1,2}",
          fn: function(date2, value) {
            setDatePart(date2, "Month", value - 1, local);
            if (date2.getMonth() !== value - 1) {
              monthOverflow = true;
            }
          }
        },
        {
          pattern: /dd/,
          regexp: "\\d{1,2}",
          fn: function(date2, value) {
            if (monthOverflow) {
              setDatePart(date2, "Month", date2.getMonth() - 1, local);
            }
            setDatePart(date2, "Date", value, local);
          }
        },
        {
          pattern: /hh/,
          regexp: "\\d{1,2}",
          fn: function(date2, value) {
            setDatePart(date2, "Hours", value, local);
          }
        },
        {
          pattern: /mm/,
          regexp: "\\d\\d",
          fn: function(date2, value) {
            setDatePart(date2, "Minutes", value, local);
          }
        },
        {
          pattern: /ss/,
          regexp: "\\d\\d",
          fn: function(date2, value) {
            setDatePart(date2, "Seconds", value, local);
          }
        },
        {
          pattern: /SSS/,
          regexp: "\\d\\d\\d",
          fn: function(date2, value) {
            setDatePart(date2, "Milliseconds", value, local);
          }
        },
        {
          pattern: /O/,
          regexp: "[+-]\\d{1,2}:?\\d{2}?|Z",
          fn: function(date2, value) {
            if (value === "Z") {
              value = 0;
            } else {
              value = value.replace(":", "");
            }
            var offset2 = Math.abs(value);
            var timezoneOffset = (value > 0 ? -1 : 1) * (offset2 % 100 + Math.floor(offset2 / 100) * 60);
            date2.setUTCMinutes(date2.getUTCMinutes() + timezoneOffset);
          }
        }
      ];
      var parsedPattern = matchers.reduce(
        function(p, m) {
          if (m.pattern.test(p.regexp)) {
            m.index = p.regexp.match(m.pattern).index;
            p.regexp = p.regexp.replace(m.pattern, "(" + m.regexp + ")");
          } else {
            m.index = -1;
          }
          return p;
        },
        { regexp: pattern, index: [] }
      );
      var dateFns = matchers.filter(function(m) {
        return m.index > -1;
      });
      dateFns.sort(function(a, b) {
        return a.index - b.index;
      });
      var matcher = new RegExp(parsedPattern.regexp);
      var matches = matcher.exec(str);
      if (matches) {
        var date = missingValuesDate || module2.exports.now();
        dateFns.forEach(function(f, i) {
          f.fn(date, matches[i + 1]);
        });
        return date;
      }
      throw new Error(
        "String '" + str + "' could not be parsed as '" + pattern + "'"
      );
    }
    function parse(pattern, str, missingValuesDate) {
      if (!pattern) {
        throw new Error("pattern must be supplied");
      }
      return extractDateParts(pattern, str, missingValuesDate);
    }
    function now() {
      return /* @__PURE__ */ new Date();
    }
    module2.exports = asString;
    module2.exports.asString = asString;
    module2.exports.parse = parse;
    module2.exports.now = now;
    module2.exports.ISO8601_FORMAT = "yyyy-MM-ddThh:mm:ss.SSS";
    module2.exports.ISO8601_WITH_TZ_OFFSET_FORMAT = "yyyy-MM-ddThh:mm:ss.SSSO";
    module2.exports.DATETIME_FORMAT = "dd MM yyyy hh:mm:ss.SSS";
    module2.exports.ABSOLUTETIME_FORMAT = "hh:mm:ss.SSS";
  }
});

// node_modules/log4js/lib/layouts.js
var require_layouts = __commonJS({
  "node_modules/log4js/lib/layouts.js"(exports2, module2) {
    var dateFormat = require_lib();
    var os = require("os");
    var util = require("util");
    var path2 = require("path");
    var url = require("url");
    var debug = require_src()("log4js:layouts");
    var styles = {
      // styles
      bold: [1, 22],
      italic: [3, 23],
      underline: [4, 24],
      inverse: [7, 27],
      // grayscale
      white: [37, 39],
      grey: [90, 39],
      black: [90, 39],
      // colors
      blue: [34, 39],
      cyan: [36, 39],
      green: [32, 39],
      magenta: [35, 39],
      red: [91, 39],
      yellow: [33, 39]
    };
    function colorizeStart(style) {
      return style ? `\x1B[${styles[style][0]}m` : "";
    }
    function colorizeEnd(style) {
      return style ? `\x1B[${styles[style][1]}m` : "";
    }
    function colorize(str, style) {
      return colorizeStart(style) + str + colorizeEnd(style);
    }
    function timestampLevelAndCategory(loggingEvent, colour) {
      return colorize(
        util.format(
          "[%s] [%s] %s - ",
          dateFormat.asString(loggingEvent.startTime),
          loggingEvent.level.toString(),
          loggingEvent.categoryName
        ),
        colour
      );
    }
    function basicLayout(loggingEvent) {
      return timestampLevelAndCategory(loggingEvent) + util.format(...loggingEvent.data);
    }
    function colouredLayout(loggingEvent) {
      return timestampLevelAndCategory(loggingEvent, loggingEvent.level.colour) + util.format(...loggingEvent.data);
    }
    function messagePassThroughLayout(loggingEvent) {
      return util.format(...loggingEvent.data);
    }
    function dummyLayout(loggingEvent) {
      return loggingEvent.data[0];
    }
    function patternLayout(pattern, tokens) {
      const TTCC_CONVERSION_PATTERN = "%r %p %c - %m%n";
      const regex = /%(-?[0-9]+)?(\.?-?[0-9]+)?([[\]cdhmnprzxXyflosCMAF%])(\{([^}]+)\})?|([^%]+)/;
      pattern = pattern || TTCC_CONVERSION_PATTERN;
      function categoryName(loggingEvent, specifier) {
        let loggerName = loggingEvent.categoryName;
        if (specifier) {
          const precision = parseInt(specifier, 10);
          const loggerNameBits = loggerName.split(".");
          if (precision < loggerNameBits.length) {
            loggerName = loggerNameBits.slice(loggerNameBits.length - precision).join(".");
          }
        }
        return loggerName;
      }
      function formatAsDate(loggingEvent, specifier) {
        let format = dateFormat.ISO8601_FORMAT;
        if (specifier) {
          format = specifier;
          switch (format) {
            case "ISO8601":
            case "ISO8601_FORMAT":
              format = dateFormat.ISO8601_FORMAT;
              break;
            case "ISO8601_WITH_TZ_OFFSET":
            case "ISO8601_WITH_TZ_OFFSET_FORMAT":
              format = dateFormat.ISO8601_WITH_TZ_OFFSET_FORMAT;
              break;
            case "ABSOLUTE":
              process.emitWarning(
                "Pattern %d{ABSOLUTE} is deprecated in favor of %d{ABSOLUTETIME}. Please use %d{ABSOLUTETIME} instead.",
                "DeprecationWarning",
                "log4js-node-DEP0003"
              );
              debug(
                "[log4js-node-DEP0003]",
                "DEPRECATION: Pattern %d{ABSOLUTE} is deprecated and replaced by %d{ABSOLUTETIME}."
              );
            // falls through
            case "ABSOLUTETIME":
            case "ABSOLUTETIME_FORMAT":
              format = dateFormat.ABSOLUTETIME_FORMAT;
              break;
            case "DATE":
              process.emitWarning(
                "Pattern %d{DATE} is deprecated due to the confusion it causes when used. Please use %d{DATETIME} instead.",
                "DeprecationWarning",
                "log4js-node-DEP0004"
              );
              debug(
                "[log4js-node-DEP0004]",
                "DEPRECATION: Pattern %d{DATE} is deprecated and replaced by %d{DATETIME}."
              );
            // falls through
            case "DATETIME":
            case "DATETIME_FORMAT":
              format = dateFormat.DATETIME_FORMAT;
              break;
          }
        }
        return dateFormat.asString(format, loggingEvent.startTime);
      }
      function hostname() {
        return os.hostname().toString();
      }
      function formatMessage(loggingEvent, specifier) {
        let dataSlice = loggingEvent.data;
        if (specifier) {
          const [lowerBound, upperBound] = specifier.split(",");
          dataSlice = dataSlice.slice(lowerBound, upperBound);
        }
        return util.format(...dataSlice);
      }
      function endOfLine() {
        return os.EOL;
      }
      function logLevel(loggingEvent) {
        return loggingEvent.level.toString();
      }
      function startTime(loggingEvent) {
        return dateFormat.asString("hh:mm:ss", loggingEvent.startTime);
      }
      function startColour(loggingEvent) {
        return colorizeStart(loggingEvent.level.colour);
      }
      function endColour(loggingEvent) {
        return colorizeEnd(loggingEvent.level.colour);
      }
      function percent() {
        return "%";
      }
      function pid(loggingEvent) {
        return loggingEvent && loggingEvent.pid ? loggingEvent.pid.toString() : process.pid.toString();
      }
      function clusterInfo() {
        return pid();
      }
      function userDefined(loggingEvent, specifier) {
        if (typeof tokens[specifier] !== "undefined") {
          return typeof tokens[specifier] === "function" ? tokens[specifier](loggingEvent) : tokens[specifier];
        }
        return null;
      }
      function contextDefined(loggingEvent, specifier) {
        const resolver = loggingEvent.context[specifier];
        if (typeof resolver !== "undefined") {
          return typeof resolver === "function" ? resolver(loggingEvent) : resolver;
        }
        return null;
      }
      function fileName(loggingEvent, specifier) {
        let filename = loggingEvent.fileName || "";
        const convertFileURLToPath = function(filepath) {
          const urlPrefix = "file://";
          if (filepath.startsWith(urlPrefix)) {
            if (typeof url.fileURLToPath === "function") {
              filepath = url.fileURLToPath(filepath);
            } else {
              filepath = path2.normalize(
                filepath.replace(new RegExp(`^${urlPrefix}`), "")
              );
              if (process.platform === "win32") {
                if (filepath.startsWith("\\")) {
                  filepath = filepath.slice(1);
                } else {
                  filepath = path2.sep + path2.sep + filepath;
                }
              }
            }
          }
          return filepath;
        };
        filename = convertFileURLToPath(filename);
        if (specifier) {
          const fileDepth = parseInt(specifier, 10);
          const fileList = filename.split(path2.sep);
          if (fileList.length > fileDepth) {
            filename = fileList.slice(-fileDepth).join(path2.sep);
          }
        }
        return filename;
      }
      function lineNumber(loggingEvent) {
        return loggingEvent.lineNumber ? `${loggingEvent.lineNumber}` : "";
      }
      function columnNumber(loggingEvent) {
        return loggingEvent.columnNumber ? `${loggingEvent.columnNumber}` : "";
      }
      function callStack(loggingEvent) {
        return loggingEvent.callStack || "";
      }
      function className(loggingEvent) {
        return loggingEvent.className || "";
      }
      function functionName(loggingEvent) {
        return loggingEvent.functionName || "";
      }
      function functionAlias(loggingEvent) {
        return loggingEvent.functionAlias || "";
      }
      function callerName(loggingEvent) {
        return loggingEvent.callerName || "";
      }
      const replacers = {
        c: categoryName,
        d: formatAsDate,
        h: hostname,
        m: formatMessage,
        n: endOfLine,
        p: logLevel,
        r: startTime,
        "[": startColour,
        "]": endColour,
        y: clusterInfo,
        z: pid,
        "%": percent,
        x: userDefined,
        X: contextDefined,
        f: fileName,
        l: lineNumber,
        o: columnNumber,
        s: callStack,
        C: className,
        M: functionName,
        A: functionAlias,
        F: callerName
      };
      function replaceToken(conversionCharacter, loggingEvent, specifier) {
        return replacers[conversionCharacter](loggingEvent, specifier);
      }
      function truncate(truncation, toTruncate) {
        let len;
        if (truncation) {
          len = parseInt(truncation.slice(1), 10);
          return len > 0 ? toTruncate.slice(0, len) : toTruncate.slice(len);
        }
        return toTruncate;
      }
      function pad(padding, toPad) {
        let len;
        if (padding) {
          if (padding.charAt(0) === "-") {
            len = parseInt(padding.slice(1), 10);
            while (toPad.length < len) {
              toPad += " ";
            }
          } else {
            len = parseInt(padding, 10);
            while (toPad.length < len) {
              toPad = ` ${toPad}`;
            }
          }
        }
        return toPad;
      }
      function truncateAndPad(toTruncAndPad, truncation, padding) {
        let replacement = toTruncAndPad;
        replacement = truncate(truncation, replacement);
        replacement = pad(padding, replacement);
        return replacement;
      }
      return function(loggingEvent) {
        let formattedString = "";
        let result;
        let searchString = pattern;
        while ((result = regex.exec(searchString)) !== null) {
          const padding = result[1];
          const truncation = result[2];
          const conversionCharacter = result[3];
          const specifier = result[5];
          const text = result[6];
          if (text) {
            formattedString += text.toString();
          } else {
            const replacement = replaceToken(
              conversionCharacter,
              loggingEvent,
              specifier
            );
            formattedString += truncateAndPad(replacement, truncation, padding);
          }
          searchString = searchString.slice(result.index + result[0].length);
        }
        return formattedString;
      };
    }
    var layoutMakers = {
      messagePassThrough() {
        return messagePassThroughLayout;
      },
      basic() {
        return basicLayout;
      },
      colored() {
        return colouredLayout;
      },
      coloured() {
        return colouredLayout;
      },
      pattern(config) {
        return patternLayout(config && config.pattern, config && config.tokens);
      },
      dummy() {
        return dummyLayout;
      }
    };
    module2.exports = {
      basicLayout,
      messagePassThroughLayout,
      patternLayout,
      colouredLayout,
      coloredLayout: colouredLayout,
      dummyLayout,
      addLayout(name, serializerGenerator) {
        layoutMakers[name] = serializerGenerator;
      },
      layout(name, config) {
        return layoutMakers[name] && layoutMakers[name](config);
      }
    };
  }
});

// node_modules/log4js/lib/levels.js
var require_levels = __commonJS({
  "node_modules/log4js/lib/levels.js"(exports2, module2) {
    var configuration = require_configuration();
    var validColours = [
      "white",
      "grey",
      "black",
      "blue",
      "cyan",
      "green",
      "magenta",
      "red",
      "yellow"
    ];
    var Level = class _Level {
      constructor(level, levelStr, colour) {
        this.level = level;
        this.levelStr = levelStr;
        this.colour = colour;
      }
      toString() {
        return this.levelStr;
      }
      /**
       * converts given String to corresponding Level
       * @param {(Level|string)} sArg -- String value of Level OR Log4js.Level
       * @param {Level} [defaultLevel] -- default Level, if no String representation
       * @return {Level}
       */
      static getLevel(sArg, defaultLevel) {
        if (!sArg) {
          return defaultLevel;
        }
        if (sArg instanceof _Level) {
          return sArg;
        }
        if (sArg instanceof Object && sArg.levelStr) {
          sArg = sArg.levelStr;
        }
        return _Level[sArg.toString().toUpperCase()] || defaultLevel;
      }
      static addLevels(customLevels) {
        if (customLevels) {
          const levels = Object.keys(customLevels);
          levels.forEach((l) => {
            const levelStr = l.toUpperCase();
            _Level[levelStr] = new _Level(
              customLevels[l].value,
              levelStr,
              customLevels[l].colour
            );
            const existingLevelIndex = _Level.levels.findIndex(
              (lvl) => lvl.levelStr === levelStr
            );
            if (existingLevelIndex > -1) {
              _Level.levels[existingLevelIndex] = _Level[levelStr];
            } else {
              _Level.levels.push(_Level[levelStr]);
            }
          });
          _Level.levels.sort((a, b) => a.level - b.level);
        }
      }
      isLessThanOrEqualTo(otherLevel) {
        if (typeof otherLevel === "string") {
          otherLevel = _Level.getLevel(otherLevel);
        }
        return this.level <= otherLevel.level;
      }
      isGreaterThanOrEqualTo(otherLevel) {
        if (typeof otherLevel === "string") {
          otherLevel = _Level.getLevel(otherLevel);
        }
        return this.level >= otherLevel.level;
      }
      isEqualTo(otherLevel) {
        if (typeof otherLevel === "string") {
          otherLevel = _Level.getLevel(otherLevel);
        }
        return this.level === otherLevel.level;
      }
    };
    Level.levels = [];
    Level.addLevels({
      ALL: { value: Number.MIN_VALUE, colour: "grey" },
      TRACE: { value: 5e3, colour: "blue" },
      DEBUG: { value: 1e4, colour: "cyan" },
      INFO: { value: 2e4, colour: "green" },
      WARN: { value: 3e4, colour: "yellow" },
      ERROR: { value: 4e4, colour: "red" },
      FATAL: { value: 5e4, colour: "magenta" },
      MARK: { value: 9007199254740992, colour: "grey" },
      // 2^53
      OFF: { value: Number.MAX_VALUE, colour: "grey" }
    });
    configuration.addListener((config) => {
      const levelConfig = config.levels;
      if (levelConfig) {
        configuration.throwExceptionIf(
          config,
          configuration.not(configuration.anObject(levelConfig)),
          "levels must be an object"
        );
        const newLevels = Object.keys(levelConfig);
        newLevels.forEach((l) => {
          configuration.throwExceptionIf(
            config,
            configuration.not(configuration.validIdentifier(l)),
            `level name "${l}" is not a valid identifier (must start with a letter, only contain A-Z,a-z,0-9,_)`
          );
          configuration.throwExceptionIf(
            config,
            configuration.not(configuration.anObject(levelConfig[l])),
            `level "${l}" must be an object`
          );
          configuration.throwExceptionIf(
            config,
            configuration.not(levelConfig[l].value),
            `level "${l}" must have a 'value' property`
          );
          configuration.throwExceptionIf(
            config,
            configuration.not(configuration.anInteger(levelConfig[l].value)),
            `level "${l}".value must have an integer value`
          );
          configuration.throwExceptionIf(
            config,
            configuration.not(levelConfig[l].colour),
            `level "${l}" must have a 'colour' property`
          );
          configuration.throwExceptionIf(
            config,
            configuration.not(validColours.indexOf(levelConfig[l].colour) > -1),
            `level "${l}".colour must be one of ${validColours.join(", ")}`
          );
        });
      }
    });
    configuration.addListener((config) => {
      Level.addLevels(config.levels);
    });
    module2.exports = Level;
  }
});

// node_modules/flatted/cjs/index.js
var require_cjs = __commonJS({
  "node_modules/flatted/cjs/index.js"(exports2) {
    "use strict";
    var { parse: $parse, stringify: $stringify } = JSON;
    var { keys } = Object;
    var Primitive = String;
    var primitive = "string";
    var ignore = {};
    var object = "object";
    var noop = (_, value) => value;
    var box = (value) => {
      if (typeof value === object && value) {
        for (let ke = keys(value), { length } = ke, y = 0; y < length; y++) {
          const k = ke[y];
          if (typeof value[k] === primitive)
            value[k] = new Primitive(value[k]);
        }
      }
      return value;
    };
    var resolver = (input, lazy, parsed, $) => (output) => {
      for (let ke = keys(output), { length } = ke, y = 0; y < length; y++) {
        const k = ke[y];
        const value = output[k];
        if (value instanceof Primitive) {
          const tmp = input[+value];
          if (typeof tmp === object && tmp && !parsed.has(tmp)) {
            parsed.add(tmp);
            output[k] = ignore;
            lazy.push({ o: output, k, r: tmp });
          } else
            output[k] = $.call(output, k, tmp);
        } else if (output[k] !== ignore)
          output[k] = $.call(output, k, value);
      }
      return output;
    };
    var set = (known, input, value) => {
      const index = Primitive(input.push(value) - 1);
      known.set(value, index);
      return index;
    };
    var parse = (text, reviver) => {
      const input = $parse(text).map(box);
      const $ = reviver || noop;
      let value = input[0];
      if (typeof value === object && value) {
        const lazy = [];
        const revive = resolver(input, lazy, /* @__PURE__ */ new Set(), $);
        value = revive(value);
        let i = 0;
        while (i < lazy.length)
          revive(lazy[i++].r);
        while (i--) {
          const { o, k, r } = lazy[i];
          o[k] = $.call(o, k, r);
        }
      }
      return $.call({ "": value }, "", value);
    };
    exports2.parse = parse;
    var stringify = (value, replacer, space) => {
      const properties = Array.isArray(replacer) ? [] : null;
      if (properties) {
        for (let i2 = 0; i2 < replacer.length; i2++) {
          const key = replacer[i2];
          if (typeof key === primitive || typeof key === "number")
            properties.push(Primitive(key));
        }
      }
      const root = { "": value };
      const $ = properties ? function(k, v) {
        return this === root || Array.isArray(this) || -1 < properties.indexOf(k) ? v : void 0;
      } : replacer || noop;
      const known = /* @__PURE__ */ new Map();
      const input = [];
      const output = [];
      let i = +set(known, input, $.call(root, "", value));
      let firstRun = !i;
      while (i < input.length) {
        firstRun = true;
        output[i] = $stringify(input[i++], replace, space);
      }
      return "[" + output.join(",") + "]";
      function replace(key, value2) {
        if (firstRun) {
          firstRun = !firstRun;
          return value2;
        }
        const after = $.call(this, key, value2);
        switch (typeof after) {
          case object:
            if (after === null) return after;
          case primitive:
            return known.get(after) || set(known, input, after);
        }
        return after;
      }
    };
    exports2.stringify = stringify;
    var toJSON = (value) => $parse(stringify(value));
    exports2.toJSON = toJSON;
    var fromJSON = (value) => parse($stringify(value));
    exports2.fromJSON = fromJSON;
  }
});

// node_modules/log4js/lib/LoggingEvent.js
var require_LoggingEvent = __commonJS({
  "node_modules/log4js/lib/LoggingEvent.js"(exports2, module2) {
    var flatted = require_cjs();
    var levels = require_levels();
    var SerDe = class {
      constructor() {
        const deserialise = {
          __LOG4JS_undefined__: void 0,
          __LOG4JS_NaN__: Number("abc"),
          __LOG4JS_Infinity__: 1 / 0,
          "__LOG4JS_-Infinity__": -1 / 0
        };
        this.deMap = deserialise;
        this.serMap = {};
        Object.keys(this.deMap).forEach((key) => {
          const value = this.deMap[key];
          this.serMap[value] = key;
        });
      }
      canSerialise(key) {
        if (typeof key === "string") return false;
        return key in this.serMap;
      }
      serialise(key) {
        if (this.canSerialise(key)) return this.serMap[key];
        return key;
      }
      canDeserialise(key) {
        return key in this.deMap;
      }
      deserialise(key) {
        if (this.canDeserialise(key)) return this.deMap[key];
        return key;
      }
    };
    var serde = new SerDe();
    var LoggingEvent = class _LoggingEvent {
      /**
       * Models a logging event.
       * @constructor
       * @param {string} categoryName name of category
       * @param {Log4js.Level} level level of message
       * @param {Array} data objects to log
       * @param {Error} [error]
       * @author Seth Chisamore
       */
      constructor(categoryName, level, data, context, location, error) {
        this.startTime = /* @__PURE__ */ new Date();
        this.categoryName = categoryName;
        this.data = data;
        this.level = level;
        this.context = Object.assign({}, context);
        this.pid = process.pid;
        this.error = error;
        if (typeof location !== "undefined") {
          if (!location || typeof location !== "object" || Array.isArray(location))
            throw new TypeError(
              "Invalid location type passed to LoggingEvent constructor"
            );
          this.constructor._getLocationKeys().forEach((key) => {
            if (typeof location[key] !== "undefined") this[key] = location[key];
          });
        }
      }
      /** @private */
      static _getLocationKeys() {
        return [
          "fileName",
          "lineNumber",
          "columnNumber",
          "callStack",
          "className",
          "functionName",
          "functionAlias",
          "callerName"
        ];
      }
      serialise() {
        return flatted.stringify(this, (key, value) => {
          if (value instanceof Error) {
            value = Object.assign(
              { message: value.message, stack: value.stack },
              value
            );
          }
          return serde.serialise(value);
        });
      }
      static deserialise(serialised) {
        let event;
        try {
          const rehydratedEvent = flatted.parse(serialised, (key, value) => {
            if (value && value.message && value.stack) {
              const fakeError = new Error(value);
              Object.keys(value).forEach((k) => {
                fakeError[k] = value[k];
              });
              value = fakeError;
            }
            return serde.deserialise(value);
          });
          this._getLocationKeys().forEach((key) => {
            if (typeof rehydratedEvent[key] !== "undefined") {
              if (!rehydratedEvent.location) rehydratedEvent.location = {};
              rehydratedEvent.location[key] = rehydratedEvent[key];
            }
          });
          event = new _LoggingEvent(
            rehydratedEvent.categoryName,
            levels.getLevel(rehydratedEvent.level.levelStr),
            rehydratedEvent.data,
            rehydratedEvent.context,
            rehydratedEvent.location,
            rehydratedEvent.error
          );
          event.startTime = new Date(rehydratedEvent.startTime);
          event.pid = rehydratedEvent.pid;
          if (rehydratedEvent.cluster) {
            event.cluster = rehydratedEvent.cluster;
          }
        } catch (e) {
          event = new _LoggingEvent("log4js", levels.ERROR, [
            "Unable to parse log:",
            serialised,
            "because: ",
            e
          ]);
        }
        return event;
      }
    };
    module2.exports = LoggingEvent;
  }
});

// node_modules/log4js/lib/clustering.js
var require_clustering = __commonJS({
  "node_modules/log4js/lib/clustering.js"(exports2, module2) {
    var debug = require_src()("log4js:clustering");
    var LoggingEvent = require_LoggingEvent();
    var configuration = require_configuration();
    var disabled = false;
    var cluster = null;
    try {
      cluster = require("cluster");
    } catch (e) {
      debug("cluster module not present");
      disabled = true;
    }
    var listeners = [];
    var pm2 = false;
    var pm2InstanceVar = "NODE_APP_INSTANCE";
    var isPM2Master = () => pm2 && process.env[pm2InstanceVar] === "0";
    var isMaster = () => disabled || cluster && cluster.isMaster || isPM2Master();
    var sendToListeners = (logEvent) => {
      listeners.forEach((l) => l(logEvent));
    };
    var receiver = (worker, message) => {
      debug("cluster message received from worker ", worker, ": ", message);
      if (worker.topic && worker.data) {
        message = worker;
        worker = void 0;
      }
      if (message && message.topic && message.topic === "log4js:message") {
        debug("received message: ", message.data);
        const logEvent = LoggingEvent.deserialise(message.data);
        sendToListeners(logEvent);
      }
    };
    if (!disabled) {
      configuration.addListener((config) => {
        listeners.length = 0;
        ({
          pm2,
          disableClustering: disabled,
          pm2InstanceVar = "NODE_APP_INSTANCE"
        } = config);
        debug(`clustering disabled ? ${disabled}`);
        debug(`cluster.isMaster ? ${cluster && cluster.isMaster}`);
        debug(`pm2 enabled ? ${pm2}`);
        debug(`pm2InstanceVar = ${pm2InstanceVar}`);
        debug(`process.env[${pm2InstanceVar}] = ${process.env[pm2InstanceVar]}`);
        if (pm2) {
          process.removeListener("message", receiver);
        }
        if (cluster && cluster.removeListener) {
          cluster.removeListener("message", receiver);
        }
        if (disabled || config.disableClustering) {
          debug("Not listening for cluster messages, because clustering disabled.");
        } else if (isPM2Master()) {
          debug("listening for PM2 broadcast messages");
          process.on("message", receiver);
        } else if (cluster && cluster.isMaster) {
          debug("listening for cluster messages");
          cluster.on("message", receiver);
        } else {
          debug("not listening for messages, because we are not a master process");
        }
      });
    }
    module2.exports = {
      onlyOnMaster: (fn, notMaster) => isMaster() ? fn() : notMaster,
      isMaster,
      send: (msg) => {
        if (isMaster()) {
          sendToListeners(msg);
        } else {
          if (!pm2) {
            msg.cluster = {
              workerId: cluster.worker.id,
              worker: process.pid
            };
          }
          process.send({ topic: "log4js:message", data: msg.serialise() });
        }
      },
      onMessage: (listener) => {
        listeners.push(listener);
      }
    };
  }
});

// node_modules/log4js/lib/appenders/adapters.js
var require_adapters = __commonJS({
  "node_modules/log4js/lib/appenders/adapters.js"(exports2, module2) {
    function maxFileSizeUnitTransform(maxLogSize) {
      if (typeof maxLogSize === "number" && Number.isInteger(maxLogSize)) {
        return maxLogSize;
      }
      const units = {
        K: 1024,
        M: 1024 * 1024,
        G: 1024 * 1024 * 1024
      };
      const validUnit = Object.keys(units);
      const unit = maxLogSize.slice(-1).toLocaleUpperCase();
      const value = maxLogSize.slice(0, -1).trim();
      if (validUnit.indexOf(unit) < 0 || !Number.isInteger(Number(value))) {
        throw Error(`maxLogSize: "${maxLogSize}" is invalid`);
      } else {
        return value * units[unit];
      }
    }
    function adapter(configAdapter, config) {
      const newConfig = Object.assign({}, config);
      Object.keys(configAdapter).forEach((key) => {
        if (newConfig[key]) {
          newConfig[key] = configAdapter[key](config[key]);
        }
      });
      return newConfig;
    }
    function fileAppenderAdapter(config) {
      const configAdapter = {
        maxLogSize: maxFileSizeUnitTransform
      };
      return adapter(configAdapter, config);
    }
    var adapters = {
      dateFile: fileAppenderAdapter,
      file: fileAppenderAdapter,
      fileSync: fileAppenderAdapter
    };
    module2.exports.modifyConfig = (config) => adapters[config.type] ? adapters[config.type](config) : config;
  }
});

// node_modules/log4js/lib/appenders/console.js
var require_console = __commonJS({
  "node_modules/log4js/lib/appenders/console.js"(exports2, module2) {
    var consoleLog = console.log.bind(console);
    function consoleAppender(layout, timezoneOffset) {
      return (loggingEvent) => {
        consoleLog(layout(loggingEvent, timezoneOffset));
      };
    }
    function configure(config, layouts) {
      let layout = layouts.colouredLayout;
      if (config.layout) {
        layout = layouts.layout(config.layout.type, config.layout);
      }
      return consoleAppender(layout, config.timezoneOffset);
    }
    module2.exports.configure = configure;
  }
});

// node_modules/log4js/lib/appenders/stdout.js
var require_stdout = __commonJS({
  "node_modules/log4js/lib/appenders/stdout.js"(exports2) {
    function stdoutAppender(layout, timezoneOffset) {
      return (loggingEvent) => {
        process.stdout.write(`${layout(loggingEvent, timezoneOffset)}
`);
      };
    }
    function configure(config, layouts) {
      let layout = layouts.colouredLayout;
      if (config.layout) {
        layout = layouts.layout(config.layout.type, config.layout);
      }
      return stdoutAppender(layout, config.timezoneOffset);
    }
    exports2.configure = configure;
  }
});

// node_modules/log4js/lib/appenders/stderr.js
var require_stderr = __commonJS({
  "node_modules/log4js/lib/appenders/stderr.js"(exports2, module2) {
    function stderrAppender(layout, timezoneOffset) {
      return (loggingEvent) => {
        process.stderr.write(`${layout(loggingEvent, timezoneOffset)}
`);
      };
    }
    function configure(config, layouts) {
      let layout = layouts.colouredLayout;
      if (config.layout) {
        layout = layouts.layout(config.layout.type, config.layout);
      }
      return stderrAppender(layout, config.timezoneOffset);
    }
    module2.exports.configure = configure;
  }
});

// node_modules/log4js/lib/appenders/logLevelFilter.js
var require_logLevelFilter = __commonJS({
  "node_modules/log4js/lib/appenders/logLevelFilter.js"(exports2, module2) {
    function logLevelFilter(minLevelString, maxLevelString, appender, levels) {
      const minLevel = levels.getLevel(minLevelString);
      const maxLevel = levels.getLevel(maxLevelString, levels.FATAL);
      return (logEvent) => {
        const eventLevel = logEvent.level;
        if (minLevel.isLessThanOrEqualTo(eventLevel) && maxLevel.isGreaterThanOrEqualTo(eventLevel)) {
          appender(logEvent);
        }
      };
    }
    function configure(config, layouts, findAppender, levels) {
      const appender = findAppender(config.appender);
      return logLevelFilter(config.level, config.maxLevel, appender, levels);
    }
    module2.exports.configure = configure;
  }
});

// node_modules/log4js/lib/appenders/categoryFilter.js
var require_categoryFilter = __commonJS({
  "node_modules/log4js/lib/appenders/categoryFilter.js"(exports2, module2) {
    var debug = require_src()("log4js:categoryFilter");
    function categoryFilter(excludes, appender) {
      if (typeof excludes === "string") excludes = [excludes];
      return (logEvent) => {
        debug(`Checking ${logEvent.categoryName} against ${excludes}`);
        if (excludes.indexOf(logEvent.categoryName) === -1) {
          debug("Not excluded, sending to appender");
          appender(logEvent);
        }
      };
    }
    function configure(config, layouts, findAppender) {
      const appender = findAppender(config.appender);
      return categoryFilter(config.exclude, appender);
    }
    module2.exports.configure = configure;
  }
});

// node_modules/log4js/lib/appenders/noLogFilter.js
var require_noLogFilter = __commonJS({
  "node_modules/log4js/lib/appenders/noLogFilter.js"(exports2, module2) {
    var debug = require_src()("log4js:noLogFilter");
    function removeNullOrEmptyRegexp(regexp) {
      const filtered = regexp.filter((el) => el != null && el !== "");
      return filtered;
    }
    function noLogFilter(filters, appender) {
      return (logEvent) => {
        debug(`Checking data: ${logEvent.data} against filters: ${filters}`);
        if (typeof filters === "string") {
          filters = [filters];
        }
        filters = removeNullOrEmptyRegexp(filters);
        const regex = new RegExp(filters.join("|"), "i");
        if (filters.length === 0 || logEvent.data.findIndex((value) => regex.test(value)) < 0) {
          debug("Not excluded, sending to appender");
          appender(logEvent);
        }
      };
    }
    function configure(config, layouts, findAppender) {
      const appender = findAppender(config.appender);
      return noLogFilter(config.exclude, appender);
    }
    module2.exports.configure = configure;
  }
});

// node_modules/universalify/index.js
var require_universalify = __commonJS({
  "node_modules/universalify/index.js"(exports2) {
    "use strict";
    exports2.fromCallback = function(fn) {
      return Object.defineProperty(function() {
        if (typeof arguments[arguments.length - 1] === "function") fn.apply(this, arguments);
        else {
          return new Promise((resolve, reject) => {
            arguments[arguments.length] = (err, res) => {
              if (err) return reject(err);
              resolve(res);
            };
            arguments.length++;
            fn.apply(this, arguments);
          });
        }
      }, "name", { value: fn.name });
    };
    exports2.fromPromise = function(fn) {
      return Object.defineProperty(function() {
        const cb = arguments[arguments.length - 1];
        if (typeof cb !== "function") return fn.apply(this, arguments);
        else fn.apply(this, arguments).then((r) => cb(null, r), cb);
      }, "name", { value: fn.name });
    };
  }
});

// node_modules/graceful-fs/polyfills.js
var require_polyfills = __commonJS({
  "node_modules/graceful-fs/polyfills.js"(exports2, module2) {
    var constants = require("constants");
    var origCwd = process.cwd;
    var cwd = null;
    var platform = process.env.GRACEFUL_FS_PLATFORM || process.platform;
    process.cwd = function() {
      if (!cwd)
        cwd = origCwd.call(process);
      return cwd;
    };
    try {
      process.cwd();
    } catch (er) {
    }
    if (typeof process.chdir === "function") {
      chdir = process.chdir;
      process.chdir = function(d) {
        cwd = null;
        chdir.call(process, d);
      };
      if (Object.setPrototypeOf) Object.setPrototypeOf(process.chdir, chdir);
    }
    var chdir;
    module2.exports = patch;
    function patch(fs2) {
      if (constants.hasOwnProperty("O_SYMLINK") && process.version.match(/^v0\.6\.[0-2]|^v0\.5\./)) {
        patchLchmod(fs2);
      }
      if (!fs2.lutimes) {
        patchLutimes(fs2);
      }
      fs2.chown = chownFix(fs2.chown);
      fs2.fchown = chownFix(fs2.fchown);
      fs2.lchown = chownFix(fs2.lchown);
      fs2.chmod = chmodFix(fs2.chmod);
      fs2.fchmod = chmodFix(fs2.fchmod);
      fs2.lchmod = chmodFix(fs2.lchmod);
      fs2.chownSync = chownFixSync(fs2.chownSync);
      fs2.fchownSync = chownFixSync(fs2.fchownSync);
      fs2.lchownSync = chownFixSync(fs2.lchownSync);
      fs2.chmodSync = chmodFixSync(fs2.chmodSync);
      fs2.fchmodSync = chmodFixSync(fs2.fchmodSync);
      fs2.lchmodSync = chmodFixSync(fs2.lchmodSync);
      fs2.stat = statFix(fs2.stat);
      fs2.fstat = statFix(fs2.fstat);
      fs2.lstat = statFix(fs2.lstat);
      fs2.statSync = statFixSync(fs2.statSync);
      fs2.fstatSync = statFixSync(fs2.fstatSync);
      fs2.lstatSync = statFixSync(fs2.lstatSync);
      if (fs2.chmod && !fs2.lchmod) {
        fs2.lchmod = function(path2, mode, cb) {
          if (cb) process.nextTick(cb);
        };
        fs2.lchmodSync = function() {
        };
      }
      if (fs2.chown && !fs2.lchown) {
        fs2.lchown = function(path2, uid, gid, cb) {
          if (cb) process.nextTick(cb);
        };
        fs2.lchownSync = function() {
        };
      }
      if (platform === "win32") {
        fs2.rename = typeof fs2.rename !== "function" ? fs2.rename : function(fs$rename) {
          function rename(from, to, cb) {
            var start = Date.now();
            var backoff = 0;
            fs$rename(from, to, function CB(er) {
              if (er && (er.code === "EACCES" || er.code === "EPERM" || er.code === "EBUSY") && Date.now() - start < 6e4) {
                setTimeout(function() {
                  fs2.stat(to, function(stater, st) {
                    if (stater && stater.code === "ENOENT")
                      fs$rename(from, to, CB);
                    else
                      cb(er);
                  });
                }, backoff);
                if (backoff < 100)
                  backoff += 10;
                return;
              }
              if (cb) cb(er);
            });
          }
          if (Object.setPrototypeOf) Object.setPrototypeOf(rename, fs$rename);
          return rename;
        }(fs2.rename);
      }
      fs2.read = typeof fs2.read !== "function" ? fs2.read : function(fs$read) {
        function read(fd, buffer, offset, length, position, callback_) {
          var callback;
          if (callback_ && typeof callback_ === "function") {
            var eagCounter = 0;
            callback = function(er, _, __) {
              if (er && er.code === "EAGAIN" && eagCounter < 10) {
                eagCounter++;
                return fs$read.call(fs2, fd, buffer, offset, length, position, callback);
              }
              callback_.apply(this, arguments);
            };
          }
          return fs$read.call(fs2, fd, buffer, offset, length, position, callback);
        }
        if (Object.setPrototypeOf) Object.setPrototypeOf(read, fs$read);
        return read;
      }(fs2.read);
      fs2.readSync = typeof fs2.readSync !== "function" ? fs2.readSync : /* @__PURE__ */ function(fs$readSync) {
        return function(fd, buffer, offset, length, position) {
          var eagCounter = 0;
          while (true) {
            try {
              return fs$readSync.call(fs2, fd, buffer, offset, length, position);
            } catch (er) {
              if (er.code === "EAGAIN" && eagCounter < 10) {
                eagCounter++;
                continue;
              }
              throw er;
            }
          }
        };
      }(fs2.readSync);
      function patchLchmod(fs3) {
        fs3.lchmod = function(path2, mode, callback) {
          fs3.open(
            path2,
            constants.O_WRONLY | constants.O_SYMLINK,
            mode,
            function(err, fd) {
              if (err) {
                if (callback) callback(err);
                return;
              }
              fs3.fchmod(fd, mode, function(err2) {
                fs3.close(fd, function(err22) {
                  if (callback) callback(err2 || err22);
                });
              });
            }
          );
        };
        fs3.lchmodSync = function(path2, mode) {
          var fd = fs3.openSync(path2, constants.O_WRONLY | constants.O_SYMLINK, mode);
          var threw = true;
          var ret;
          try {
            ret = fs3.fchmodSync(fd, mode);
            threw = false;
          } finally {
            if (threw) {
              try {
                fs3.closeSync(fd);
              } catch (er) {
              }
            } else {
              fs3.closeSync(fd);
            }
          }
          return ret;
        };
      }
      function patchLutimes(fs3) {
        if (constants.hasOwnProperty("O_SYMLINK") && fs3.futimes) {
          fs3.lutimes = function(path2, at, mt, cb) {
            fs3.open(path2, constants.O_SYMLINK, function(er, fd) {
              if (er) {
                if (cb) cb(er);
                return;
              }
              fs3.futimes(fd, at, mt, function(er2) {
                fs3.close(fd, function(er22) {
                  if (cb) cb(er2 || er22);
                });
              });
            });
          };
          fs3.lutimesSync = function(path2, at, mt) {
            var fd = fs3.openSync(path2, constants.O_SYMLINK);
            var ret;
            var threw = true;
            try {
              ret = fs3.futimesSync(fd, at, mt);
              threw = false;
            } finally {
              if (threw) {
                try {
                  fs3.closeSync(fd);
                } catch (er) {
                }
              } else {
                fs3.closeSync(fd);
              }
            }
            return ret;
          };
        } else if (fs3.futimes) {
          fs3.lutimes = function(_a, _b, _c, cb) {
            if (cb) process.nextTick(cb);
          };
          fs3.lutimesSync = function() {
          };
        }
      }
      function chmodFix(orig) {
        if (!orig) return orig;
        return function(target, mode, cb) {
          return orig.call(fs2, target, mode, function(er) {
            if (chownErOk(er)) er = null;
            if (cb) cb.apply(this, arguments);
          });
        };
      }
      function chmodFixSync(orig) {
        if (!orig) return orig;
        return function(target, mode) {
          try {
            return orig.call(fs2, target, mode);
          } catch (er) {
            if (!chownErOk(er)) throw er;
          }
        };
      }
      function chownFix(orig) {
        if (!orig) return orig;
        return function(target, uid, gid, cb) {
          return orig.call(fs2, target, uid, gid, function(er) {
            if (chownErOk(er)) er = null;
            if (cb) cb.apply(this, arguments);
          });
        };
      }
      function chownFixSync(orig) {
        if (!orig) return orig;
        return function(target, uid, gid) {
          try {
            return orig.call(fs2, target, uid, gid);
          } catch (er) {
            if (!chownErOk(er)) throw er;
          }
        };
      }
      function statFix(orig) {
        if (!orig) return orig;
        return function(target, options, cb) {
          if (typeof options === "function") {
            cb = options;
            options = null;
          }
          function callback(er, stats) {
            if (stats) {
              if (stats.uid < 0) stats.uid += 4294967296;
              if (stats.gid < 0) stats.gid += 4294967296;
            }
            if (cb) cb.apply(this, arguments);
          }
          return options ? orig.call(fs2, target, options, callback) : orig.call(fs2, target, callback);
        };
      }
      function statFixSync(orig) {
        if (!orig) return orig;
        return function(target, options) {
          var stats = options ? orig.call(fs2, target, options) : orig.call(fs2, target);
          if (stats) {
            if (stats.uid < 0) stats.uid += 4294967296;
            if (stats.gid < 0) stats.gid += 4294967296;
          }
          return stats;
        };
      }
      function chownErOk(er) {
        if (!er)
          return true;
        if (er.code === "ENOSYS")
          return true;
        var nonroot = !process.getuid || process.getuid() !== 0;
        if (nonroot) {
          if (er.code === "EINVAL" || er.code === "EPERM")
            return true;
        }
        return false;
      }
    }
  }
});

// node_modules/graceful-fs/legacy-streams.js
var require_legacy_streams = __commonJS({
  "node_modules/graceful-fs/legacy-streams.js"(exports2, module2) {
    var Stream = require("stream").Stream;
    module2.exports = legacy;
    function legacy(fs2) {
      return {
        ReadStream,
        WriteStream
      };
      function ReadStream(path2, options) {
        if (!(this instanceof ReadStream)) return new ReadStream(path2, options);
        Stream.call(this);
        var self = this;
        this.path = path2;
        this.fd = null;
        this.readable = true;
        this.paused = false;
        this.flags = "r";
        this.mode = 438;
        this.bufferSize = 64 * 1024;
        options = options || {};
        var keys = Object.keys(options);
        for (var index = 0, length = keys.length; index < length; index++) {
          var key = keys[index];
          this[key] = options[key];
        }
        if (this.encoding) this.setEncoding(this.encoding);
        if (this.start !== void 0) {
          if ("number" !== typeof this.start) {
            throw TypeError("start must be a Number");
          }
          if (this.end === void 0) {
            this.end = Infinity;
          } else if ("number" !== typeof this.end) {
            throw TypeError("end must be a Number");
          }
          if (this.start > this.end) {
            throw new Error("start must be <= end");
          }
          this.pos = this.start;
        }
        if (this.fd !== null) {
          process.nextTick(function() {
            self._read();
          });
          return;
        }
        fs2.open(this.path, this.flags, this.mode, function(err, fd) {
          if (err) {
            self.emit("error", err);
            self.readable = false;
            return;
          }
          self.fd = fd;
          self.emit("open", fd);
          self._read();
        });
      }
      function WriteStream(path2, options) {
        if (!(this instanceof WriteStream)) return new WriteStream(path2, options);
        Stream.call(this);
        this.path = path2;
        this.fd = null;
        this.writable = true;
        this.flags = "w";
        this.encoding = "binary";
        this.mode = 438;
        this.bytesWritten = 0;
        options = options || {};
        var keys = Object.keys(options);
        for (var index = 0, length = keys.length; index < length; index++) {
          var key = keys[index];
          this[key] = options[key];
        }
        if (this.start !== void 0) {
          if ("number" !== typeof this.start) {
            throw TypeError("start must be a Number");
          }
          if (this.start < 0) {
            throw new Error("start must be >= zero");
          }
          this.pos = this.start;
        }
        this.busy = false;
        this._queue = [];
        if (this.fd === null) {
          this._open = fs2.open;
          this._queue.push([this._open, this.path, this.flags, this.mode, void 0]);
          this.flush();
        }
      }
    }
  }
});

// node_modules/graceful-fs/clone.js
var require_clone = __commonJS({
  "node_modules/graceful-fs/clone.js"(exports2, module2) {
    "use strict";
    module2.exports = clone;
    var getPrototypeOf = Object.getPrototypeOf || function(obj) {
      return obj.__proto__;
    };
    function clone(obj) {
      if (obj === null || typeof obj !== "object")
        return obj;
      if (obj instanceof Object)
        var copy = { __proto__: getPrototypeOf(obj) };
      else
        var copy = /* @__PURE__ */ Object.create(null);
      Object.getOwnPropertyNames(obj).forEach(function(key) {
        Object.defineProperty(copy, key, Object.getOwnPropertyDescriptor(obj, key));
      });
      return copy;
    }
  }
});

// node_modules/graceful-fs/graceful-fs.js
var require_graceful_fs = __commonJS({
  "node_modules/graceful-fs/graceful-fs.js"(exports2, module2) {
    var fs2 = require("fs");
    var polyfills = require_polyfills();
    var legacy = require_legacy_streams();
    var clone = require_clone();
    var util = require("util");
    var gracefulQueue;
    var previousSymbol;
    if (typeof Symbol === "function" && typeof Symbol.for === "function") {
      gracefulQueue = Symbol.for("graceful-fs.queue");
      previousSymbol = Symbol.for("graceful-fs.previous");
    } else {
      gracefulQueue = "___graceful-fs.queue";
      previousSymbol = "___graceful-fs.previous";
    }
    function noop() {
    }
    function publishQueue(context, queue2) {
      Object.defineProperty(context, gracefulQueue, {
        get: function() {
          return queue2;
        }
      });
    }
    var debug = noop;
    if (util.debuglog)
      debug = util.debuglog("gfs4");
    else if (/\bgfs4\b/i.test(process.env.NODE_DEBUG || ""))
      debug = function() {
        var m = util.format.apply(util, arguments);
        m = "GFS4: " + m.split(/\n/).join("\nGFS4: ");
        console.error(m);
      };
    if (!fs2[gracefulQueue]) {
      queue = global[gracefulQueue] || [];
      publishQueue(fs2, queue);
      fs2.close = function(fs$close) {
        function close(fd, cb) {
          return fs$close.call(fs2, fd, function(err) {
            if (!err) {
              resetQueue();
            }
            if (typeof cb === "function")
              cb.apply(this, arguments);
          });
        }
        Object.defineProperty(close, previousSymbol, {
          value: fs$close
        });
        return close;
      }(fs2.close);
      fs2.closeSync = function(fs$closeSync) {
        function closeSync(fd) {
          fs$closeSync.apply(fs2, arguments);
          resetQueue();
        }
        Object.defineProperty(closeSync, previousSymbol, {
          value: fs$closeSync
        });
        return closeSync;
      }(fs2.closeSync);
      if (/\bgfs4\b/i.test(process.env.NODE_DEBUG || "")) {
        process.on("exit", function() {
          debug(fs2[gracefulQueue]);
          require("assert").equal(fs2[gracefulQueue].length, 0);
        });
      }
    }
    var queue;
    if (!global[gracefulQueue]) {
      publishQueue(global, fs2[gracefulQueue]);
    }
    module2.exports = patch(clone(fs2));
    if (process.env.TEST_GRACEFUL_FS_GLOBAL_PATCH && !fs2.__patched) {
      module2.exports = patch(fs2);
      fs2.__patched = true;
    }
    function patch(fs3) {
      polyfills(fs3);
      fs3.gracefulify = patch;
      fs3.createReadStream = createReadStream;
      fs3.createWriteStream = createWriteStream;
      var fs$readFile = fs3.readFile;
      fs3.readFile = readFile;
      function readFile(path2, options, cb) {
        if (typeof options === "function")
          cb = options, options = null;
        return go$readFile(path2, options, cb);
        function go$readFile(path3, options2, cb2, startTime) {
          return fs$readFile(path3, options2, function(err) {
            if (err && (err.code === "EMFILE" || err.code === "ENFILE"))
              enqueue([go$readFile, [path3, options2, cb2], err, startTime || Date.now(), Date.now()]);
            else {
              if (typeof cb2 === "function")
                cb2.apply(this, arguments);
            }
          });
        }
      }
      var fs$writeFile = fs3.writeFile;
      fs3.writeFile = writeFile;
      function writeFile(path2, data, options, cb) {
        if (typeof options === "function")
          cb = options, options = null;
        return go$writeFile(path2, data, options, cb);
        function go$writeFile(path3, data2, options2, cb2, startTime) {
          return fs$writeFile(path3, data2, options2, function(err) {
            if (err && (err.code === "EMFILE" || err.code === "ENFILE"))
              enqueue([go$writeFile, [path3, data2, options2, cb2], err, startTime || Date.now(), Date.now()]);
            else {
              if (typeof cb2 === "function")
                cb2.apply(this, arguments);
            }
          });
        }
      }
      var fs$appendFile = fs3.appendFile;
      if (fs$appendFile)
        fs3.appendFile = appendFile;
      function appendFile(path2, data, options, cb) {
        if (typeof options === "function")
          cb = options, options = null;
        return go$appendFile(path2, data, options, cb);
        function go$appendFile(path3, data2, options2, cb2, startTime) {
          return fs$appendFile(path3, data2, options2, function(err) {
            if (err && (err.code === "EMFILE" || err.code === "ENFILE"))
              enqueue([go$appendFile, [path3, data2, options2, cb2], err, startTime || Date.now(), Date.now()]);
            else {
              if (typeof cb2 === "function")
                cb2.apply(this, arguments);
            }
          });
        }
      }
      var fs$copyFile = fs3.copyFile;
      if (fs$copyFile)
        fs3.copyFile = copyFile;
      function copyFile(src, dest, flags, cb) {
        if (typeof flags === "function") {
          cb = flags;
          flags = 0;
        }
        return go$copyFile(src, dest, flags, cb);
        function go$copyFile(src2, dest2, flags2, cb2, startTime) {
          return fs$copyFile(src2, dest2, flags2, function(err) {
            if (err && (err.code === "EMFILE" || err.code === "ENFILE"))
              enqueue([go$copyFile, [src2, dest2, flags2, cb2], err, startTime || Date.now(), Date.now()]);
            else {
              if (typeof cb2 === "function")
                cb2.apply(this, arguments);
            }
          });
        }
      }
      var fs$readdir = fs3.readdir;
      fs3.readdir = readdir;
      var noReaddirOptionVersions = /^v[0-5]\./;
      function readdir(path2, options, cb) {
        if (typeof options === "function")
          cb = options, options = null;
        var go$readdir = noReaddirOptionVersions.test(process.version) ? function go$readdir2(path3, options2, cb2, startTime) {
          return fs$readdir(path3, fs$readdirCallback(
            path3,
            options2,
            cb2,
            startTime
          ));
        } : function go$readdir2(path3, options2, cb2, startTime) {
          return fs$readdir(path3, options2, fs$readdirCallback(
            path3,
            options2,
            cb2,
            startTime
          ));
        };
        return go$readdir(path2, options, cb);
        function fs$readdirCallback(path3, options2, cb2, startTime) {
          return function(err, files) {
            if (err && (err.code === "EMFILE" || err.code === "ENFILE"))
              enqueue([
                go$readdir,
                [path3, options2, cb2],
                err,
                startTime || Date.now(),
                Date.now()
              ]);
            else {
              if (files && files.sort)
                files.sort();
              if (typeof cb2 === "function")
                cb2.call(this, err, files);
            }
          };
        }
      }
      if (process.version.substr(0, 4) === "v0.8") {
        var legStreams = legacy(fs3);
        ReadStream = legStreams.ReadStream;
        WriteStream = legStreams.WriteStream;
      }
      var fs$ReadStream = fs3.ReadStream;
      if (fs$ReadStream) {
        ReadStream.prototype = Object.create(fs$ReadStream.prototype);
        ReadStream.prototype.open = ReadStream$open;
      }
      var fs$WriteStream = fs3.WriteStream;
      if (fs$WriteStream) {
        WriteStream.prototype = Object.create(fs$WriteStream.prototype);
        WriteStream.prototype.open = WriteStream$open;
      }
      Object.defineProperty(fs3, "ReadStream", {
        get: function() {
          return ReadStream;
        },
        set: function(val) {
          ReadStream = val;
        },
        enumerable: true,
        configurable: true
      });
      Object.defineProperty(fs3, "WriteStream", {
        get: function() {
          return WriteStream;
        },
        set: function(val) {
          WriteStream = val;
        },
        enumerable: true,
        configurable: true
      });
      var FileReadStream = ReadStream;
      Object.defineProperty(fs3, "FileReadStream", {
        get: function() {
          return FileReadStream;
        },
        set: function(val) {
          FileReadStream = val;
        },
        enumerable: true,
        configurable: true
      });
      var FileWriteStream = WriteStream;
      Object.defineProperty(fs3, "FileWriteStream", {
        get: function() {
          return FileWriteStream;
        },
        set: function(val) {
          FileWriteStream = val;
        },
        enumerable: true,
        configurable: true
      });
      function ReadStream(path2, options) {
        if (this instanceof ReadStream)
          return fs$ReadStream.apply(this, arguments), this;
        else
          return ReadStream.apply(Object.create(ReadStream.prototype), arguments);
      }
      function ReadStream$open() {
        var that = this;
        open(that.path, that.flags, that.mode, function(err, fd) {
          if (err) {
            if (that.autoClose)
              that.destroy();
            that.emit("error", err);
          } else {
            that.fd = fd;
            that.emit("open", fd);
            that.read();
          }
        });
      }
      function WriteStream(path2, options) {
        if (this instanceof WriteStream)
          return fs$WriteStream.apply(this, arguments), this;
        else
          return WriteStream.apply(Object.create(WriteStream.prototype), arguments);
      }
      function WriteStream$open() {
        var that = this;
        open(that.path, that.flags, that.mode, function(err, fd) {
          if (err) {
            that.destroy();
            that.emit("error", err);
          } else {
            that.fd = fd;
            that.emit("open", fd);
          }
        });
      }
      function createReadStream(path2, options) {
        return new fs3.ReadStream(path2, options);
      }
      function createWriteStream(path2, options) {
        return new fs3.WriteStream(path2, options);
      }
      var fs$open = fs3.open;
      fs3.open = open;
      function open(path2, flags, mode, cb) {
        if (typeof mode === "function")
          cb = mode, mode = null;
        return go$open(path2, flags, mode, cb);
        function go$open(path3, flags2, mode2, cb2, startTime) {
          return fs$open(path3, flags2, mode2, function(err, fd) {
            if (err && (err.code === "EMFILE" || err.code === "ENFILE"))
              enqueue([go$open, [path3, flags2, mode2, cb2], err, startTime || Date.now(), Date.now()]);
            else {
              if (typeof cb2 === "function")
                cb2.apply(this, arguments);
            }
          });
        }
      }
      return fs3;
    }
    function enqueue(elem) {
      debug("ENQUEUE", elem[0].name, elem[1]);
      fs2[gracefulQueue].push(elem);
      retry();
    }
    var retryTimer;
    function resetQueue() {
      var now = Date.now();
      for (var i = 0; i < fs2[gracefulQueue].length; ++i) {
        if (fs2[gracefulQueue][i].length > 2) {
          fs2[gracefulQueue][i][3] = now;
          fs2[gracefulQueue][i][4] = now;
        }
      }
      retry();
    }
    function retry() {
      clearTimeout(retryTimer);
      retryTimer = void 0;
      if (fs2[gracefulQueue].length === 0)
        return;
      var elem = fs2[gracefulQueue].shift();
      var fn = elem[0];
      var args = elem[1];
      var err = elem[2];
      var startTime = elem[3];
      var lastTime = elem[4];
      if (startTime === void 0) {
        debug("RETRY", fn.name, args);
        fn.apply(null, args);
      } else if (Date.now() - startTime >= 6e4) {
        debug("TIMEOUT", fn.name, args);
        var cb = args.pop();
        if (typeof cb === "function")
          cb.call(null, err);
      } else {
        var sinceAttempt = Date.now() - lastTime;
        var sinceStart = Math.max(lastTime - startTime, 1);
        var desiredDelay = Math.min(sinceStart * 1.2, 100);
        if (sinceAttempt >= desiredDelay) {
          debug("RETRY", fn.name, args);
          fn.apply(null, args.concat([startTime]));
        } else {
          fs2[gracefulQueue].push(elem);
        }
      }
      if (retryTimer === void 0) {
        retryTimer = setTimeout(retry, 0);
      }
    }
  }
});

// node_modules/fs-extra/lib/fs/index.js
var require_fs = __commonJS({
  "node_modules/fs-extra/lib/fs/index.js"(exports2) {
    "use strict";
    var u = require_universalify().fromCallback;
    var fs2 = require_graceful_fs();
    var api = [
      "access",
      "appendFile",
      "chmod",
      "chown",
      "close",
      "copyFile",
      "fchmod",
      "fchown",
      "fdatasync",
      "fstat",
      "fsync",
      "ftruncate",
      "futimes",
      "lchown",
      "lchmod",
      "link",
      "lstat",
      "mkdir",
      "mkdtemp",
      "open",
      "readFile",
      "readdir",
      "readlink",
      "realpath",
      "rename",
      "rmdir",
      "stat",
      "symlink",
      "truncate",
      "unlink",
      "utimes",
      "writeFile"
    ].filter((key) => {
      return typeof fs2[key] === "function";
    });
    Object.keys(fs2).forEach((key) => {
      if (key === "promises") {
        return;
      }
      exports2[key] = fs2[key];
    });
    api.forEach((method) => {
      exports2[method] = u(fs2[method]);
    });
    exports2.exists = function(filename, callback) {
      if (typeof callback === "function") {
        return fs2.exists(filename, callback);
      }
      return new Promise((resolve) => {
        return fs2.exists(filename, resolve);
      });
    };
    exports2.read = function(fd, buffer, offset, length, position, callback) {
      if (typeof callback === "function") {
        return fs2.read(fd, buffer, offset, length, position, callback);
      }
      return new Promise((resolve, reject) => {
        fs2.read(fd, buffer, offset, length, position, (err, bytesRead, buffer2) => {
          if (err) return reject(err);
          resolve({ bytesRead, buffer: buffer2 });
        });
      });
    };
    exports2.write = function(fd, buffer, ...args) {
      if (typeof args[args.length - 1] === "function") {
        return fs2.write(fd, buffer, ...args);
      }
      return new Promise((resolve, reject) => {
        fs2.write(fd, buffer, ...args, (err, bytesWritten, buffer2) => {
          if (err) return reject(err);
          resolve({ bytesWritten, buffer: buffer2 });
        });
      });
    };
    if (typeof fs2.realpath.native === "function") {
      exports2.realpath.native = u(fs2.realpath.native);
    }
  }
});

// node_modules/fs-extra/lib/mkdirs/win32.js
var require_win32 = __commonJS({
  "node_modules/fs-extra/lib/mkdirs/win32.js"(exports2, module2) {
    "use strict";
    var path2 = require("path");
    function getRootPath(p) {
      p = path2.normalize(path2.resolve(p)).split(path2.sep);
      if (p.length > 0) return p[0];
      return null;
    }
    var INVALID_PATH_CHARS = /[<>:"|?*]/;
    function invalidWin32Path(p) {
      const rp = getRootPath(p);
      p = p.replace(rp, "");
      return INVALID_PATH_CHARS.test(p);
    }
    module2.exports = {
      getRootPath,
      invalidWin32Path
    };
  }
});

// node_modules/fs-extra/lib/mkdirs/mkdirs.js
var require_mkdirs = __commonJS({
  "node_modules/fs-extra/lib/mkdirs/mkdirs.js"(exports2, module2) {
    "use strict";
    var fs2 = require_graceful_fs();
    var path2 = require("path");
    var invalidWin32Path = require_win32().invalidWin32Path;
    var o777 = parseInt("0777", 8);
    function mkdirs(p, opts, callback, made) {
      if (typeof opts === "function") {
        callback = opts;
        opts = {};
      } else if (!opts || typeof opts !== "object") {
        opts = { mode: opts };
      }
      if (process.platform === "win32" && invalidWin32Path(p)) {
        const errInval = new Error(p + " contains invalid WIN32 path characters.");
        errInval.code = "EINVAL";
        return callback(errInval);
      }
      let mode = opts.mode;
      const xfs = opts.fs || fs2;
      if (mode === void 0) {
        mode = o777 & ~process.umask();
      }
      if (!made) made = null;
      callback = callback || function() {
      };
      p = path2.resolve(p);
      xfs.mkdir(p, mode, (er) => {
        if (!er) {
          made = made || p;
          return callback(null, made);
        }
        switch (er.code) {
          case "ENOENT":
            if (path2.dirname(p) === p) return callback(er);
            mkdirs(path2.dirname(p), opts, (er2, made2) => {
              if (er2) callback(er2, made2);
              else mkdirs(p, opts, callback, made2);
            });
            break;
          // In the case of any other error, just see if there's a dir
          // there already.  If so, then hooray!  If not, then something
          // is borked.
          default:
            xfs.stat(p, (er2, stat) => {
              if (er2 || !stat.isDirectory()) callback(er, made);
              else callback(null, made);
            });
            break;
        }
      });
    }
    module2.exports = mkdirs;
  }
});

// node_modules/fs-extra/lib/mkdirs/mkdirs-sync.js
var require_mkdirs_sync = __commonJS({
  "node_modules/fs-extra/lib/mkdirs/mkdirs-sync.js"(exports2, module2) {
    "use strict";
    var fs2 = require_graceful_fs();
    var path2 = require("path");
    var invalidWin32Path = require_win32().invalidWin32Path;
    var o777 = parseInt("0777", 8);
    function mkdirsSync(p, opts, made) {
      if (!opts || typeof opts !== "object") {
        opts = { mode: opts };
      }
      let mode = opts.mode;
      const xfs = opts.fs || fs2;
      if (process.platform === "win32" && invalidWin32Path(p)) {
        const errInval = new Error(p + " contains invalid WIN32 path characters.");
        errInval.code = "EINVAL";
        throw errInval;
      }
      if (mode === void 0) {
        mode = o777 & ~process.umask();
      }
      if (!made) made = null;
      p = path2.resolve(p);
      try {
        xfs.mkdirSync(p, mode);
        made = made || p;
      } catch (err0) {
        if (err0.code === "ENOENT") {
          if (path2.dirname(p) === p) throw err0;
          made = mkdirsSync(path2.dirname(p), opts, made);
          mkdirsSync(p, opts, made);
        } else {
          let stat;
          try {
            stat = xfs.statSync(p);
          } catch (err1) {
            throw err0;
          }
          if (!stat.isDirectory()) throw err0;
        }
      }
      return made;
    }
    module2.exports = mkdirsSync;
  }
});

// node_modules/fs-extra/lib/mkdirs/index.js
var require_mkdirs2 = __commonJS({
  "node_modules/fs-extra/lib/mkdirs/index.js"(exports2, module2) {
    "use strict";
    var u = require_universalify().fromCallback;
    var mkdirs = u(require_mkdirs());
    var mkdirsSync = require_mkdirs_sync();
    module2.exports = {
      mkdirs,
      mkdirsSync,
      // alias
      mkdirp: mkdirs,
      mkdirpSync: mkdirsSync,
      ensureDir: mkdirs,
      ensureDirSync: mkdirsSync
    };
  }
});

// node_modules/fs-extra/lib/util/utimes.js
var require_utimes = __commonJS({
  "node_modules/fs-extra/lib/util/utimes.js"(exports2, module2) {
    "use strict";
    var fs2 = require_graceful_fs();
    var os = require("os");
    var path2 = require("path");
    function hasMillisResSync() {
      let tmpfile = path2.join("millis-test-sync" + Date.now().toString() + Math.random().toString().slice(2));
      tmpfile = path2.join(os.tmpdir(), tmpfile);
      const d = /* @__PURE__ */ new Date(1435410243862);
      fs2.writeFileSync(tmpfile, "https://github.com/jprichardson/node-fs-extra/pull/141");
      const fd = fs2.openSync(tmpfile, "r+");
      fs2.futimesSync(fd, d, d);
      fs2.closeSync(fd);
      return fs2.statSync(tmpfile).mtime > 1435410243e3;
    }
    function hasMillisRes(callback) {
      let tmpfile = path2.join("millis-test" + Date.now().toString() + Math.random().toString().slice(2));
      tmpfile = path2.join(os.tmpdir(), tmpfile);
      const d = /* @__PURE__ */ new Date(1435410243862);
      fs2.writeFile(tmpfile, "https://github.com/jprichardson/node-fs-extra/pull/141", (err) => {
        if (err) return callback(err);
        fs2.open(tmpfile, "r+", (err2, fd) => {
          if (err2) return callback(err2);
          fs2.futimes(fd, d, d, (err3) => {
            if (err3) return callback(err3);
            fs2.close(fd, (err4) => {
              if (err4) return callback(err4);
              fs2.stat(tmpfile, (err5, stats) => {
                if (err5) return callback(err5);
                callback(null, stats.mtime > 1435410243e3);
              });
            });
          });
        });
      });
    }
    function timeRemoveMillis(timestamp) {
      if (typeof timestamp === "number") {
        return Math.floor(timestamp / 1e3) * 1e3;
      } else if (timestamp instanceof Date) {
        return new Date(Math.floor(timestamp.getTime() / 1e3) * 1e3);
      } else {
        throw new Error("fs-extra: timeRemoveMillis() unknown parameter type");
      }
    }
    function utimesMillis(path3, atime, mtime, callback) {
      fs2.open(path3, "r+", (err, fd) => {
        if (err) return callback(err);
        fs2.futimes(fd, atime, mtime, (futimesErr) => {
          fs2.close(fd, (closeErr) => {
            if (callback) callback(futimesErr || closeErr);
          });
        });
      });
    }
    function utimesMillisSync(path3, atime, mtime) {
      const fd = fs2.openSync(path3, "r+");
      fs2.futimesSync(fd, atime, mtime);
      return fs2.closeSync(fd);
    }
    module2.exports = {
      hasMillisRes,
      hasMillisResSync,
      timeRemoveMillis,
      utimesMillis,
      utimesMillisSync
    };
  }
});

// node_modules/fs-extra/lib/util/stat.js
var require_stat = __commonJS({
  "node_modules/fs-extra/lib/util/stat.js"(exports2, module2) {
    "use strict";
    var fs2 = require_graceful_fs();
    var path2 = require("path");
    var NODE_VERSION_MAJOR_WITH_BIGINT = 10;
    var NODE_VERSION_MINOR_WITH_BIGINT = 5;
    var NODE_VERSION_PATCH_WITH_BIGINT = 0;
    var nodeVersion = process.versions.node.split(".");
    var nodeVersionMajor = Number.parseInt(nodeVersion[0], 10);
    var nodeVersionMinor = Number.parseInt(nodeVersion[1], 10);
    var nodeVersionPatch = Number.parseInt(nodeVersion[2], 10);
    function nodeSupportsBigInt() {
      if (nodeVersionMajor > NODE_VERSION_MAJOR_WITH_BIGINT) {
        return true;
      } else if (nodeVersionMajor === NODE_VERSION_MAJOR_WITH_BIGINT) {
        if (nodeVersionMinor > NODE_VERSION_MINOR_WITH_BIGINT) {
          return true;
        } else if (nodeVersionMinor === NODE_VERSION_MINOR_WITH_BIGINT) {
          if (nodeVersionPatch >= NODE_VERSION_PATCH_WITH_BIGINT) {
            return true;
          }
        }
      }
      return false;
    }
    function getStats(src, dest, cb) {
      if (nodeSupportsBigInt()) {
        fs2.stat(src, { bigint: true }, (err, srcStat) => {
          if (err) return cb(err);
          fs2.stat(dest, { bigint: true }, (err2, destStat) => {
            if (err2) {
              if (err2.code === "ENOENT") return cb(null, { srcStat, destStat: null });
              return cb(err2);
            }
            return cb(null, { srcStat, destStat });
          });
        });
      } else {
        fs2.stat(src, (err, srcStat) => {
          if (err) return cb(err);
          fs2.stat(dest, (err2, destStat) => {
            if (err2) {
              if (err2.code === "ENOENT") return cb(null, { srcStat, destStat: null });
              return cb(err2);
            }
            return cb(null, { srcStat, destStat });
          });
        });
      }
    }
    function getStatsSync(src, dest) {
      let srcStat, destStat;
      if (nodeSupportsBigInt()) {
        srcStat = fs2.statSync(src, { bigint: true });
      } else {
        srcStat = fs2.statSync(src);
      }
      try {
        if (nodeSupportsBigInt()) {
          destStat = fs2.statSync(dest, { bigint: true });
        } else {
          destStat = fs2.statSync(dest);
        }
      } catch (err) {
        if (err.code === "ENOENT") return { srcStat, destStat: null };
        throw err;
      }
      return { srcStat, destStat };
    }
    function checkPaths(src, dest, funcName, cb) {
      getStats(src, dest, (err, stats) => {
        if (err) return cb(err);
        const { srcStat, destStat } = stats;
        if (destStat && destStat.ino && destStat.dev && destStat.ino === srcStat.ino && destStat.dev === srcStat.dev) {
          return cb(new Error("Source and destination must not be the same."));
        }
        if (srcStat.isDirectory() && isSrcSubdir(src, dest)) {
          return cb(new Error(errMsg(src, dest, funcName)));
        }
        return cb(null, { srcStat, destStat });
      });
    }
    function checkPathsSync(src, dest, funcName) {
      const { srcStat, destStat } = getStatsSync(src, dest);
      if (destStat && destStat.ino && destStat.dev && destStat.ino === srcStat.ino && destStat.dev === srcStat.dev) {
        throw new Error("Source and destination must not be the same.");
      }
      if (srcStat.isDirectory() && isSrcSubdir(src, dest)) {
        throw new Error(errMsg(src, dest, funcName));
      }
      return { srcStat, destStat };
    }
    function checkParentPaths(src, srcStat, dest, funcName, cb) {
      const srcParent = path2.resolve(path2.dirname(src));
      const destParent = path2.resolve(path2.dirname(dest));
      if (destParent === srcParent || destParent === path2.parse(destParent).root) return cb();
      if (nodeSupportsBigInt()) {
        fs2.stat(destParent, { bigint: true }, (err, destStat) => {
          if (err) {
            if (err.code === "ENOENT") return cb();
            return cb(err);
          }
          if (destStat.ino && destStat.dev && destStat.ino === srcStat.ino && destStat.dev === srcStat.dev) {
            return cb(new Error(errMsg(src, dest, funcName)));
          }
          return checkParentPaths(src, srcStat, destParent, funcName, cb);
        });
      } else {
        fs2.stat(destParent, (err, destStat) => {
          if (err) {
            if (err.code === "ENOENT") return cb();
            return cb(err);
          }
          if (destStat.ino && destStat.dev && destStat.ino === srcStat.ino && destStat.dev === srcStat.dev) {
            return cb(new Error(errMsg(src, dest, funcName)));
          }
          return checkParentPaths(src, srcStat, destParent, funcName, cb);
        });
      }
    }
    function checkParentPathsSync(src, srcStat, dest, funcName) {
      const srcParent = path2.resolve(path2.dirname(src));
      const destParent = path2.resolve(path2.dirname(dest));
      if (destParent === srcParent || destParent === path2.parse(destParent).root) return;
      let destStat;
      try {
        if (nodeSupportsBigInt()) {
          destStat = fs2.statSync(destParent, { bigint: true });
        } else {
          destStat = fs2.statSync(destParent);
        }
      } catch (err) {
        if (err.code === "ENOENT") return;
        throw err;
      }
      if (destStat.ino && destStat.dev && destStat.ino === srcStat.ino && destStat.dev === srcStat.dev) {
        throw new Error(errMsg(src, dest, funcName));
      }
      return checkParentPathsSync(src, srcStat, destParent, funcName);
    }
    function isSrcSubdir(src, dest) {
      const srcArr = path2.resolve(src).split(path2.sep).filter((i) => i);
      const destArr = path2.resolve(dest).split(path2.sep).filter((i) => i);
      return srcArr.reduce((acc, cur, i) => acc && destArr[i] === cur, true);
    }
    function errMsg(src, dest, funcName) {
      return `Cannot ${funcName} '${src}' to a subdirectory of itself, '${dest}'.`;
    }
    module2.exports = {
      checkPaths,
      checkPathsSync,
      checkParentPaths,
      checkParentPathsSync,
      isSrcSubdir
    };
  }
});

// node_modules/fs-extra/lib/util/buffer.js
var require_buffer = __commonJS({
  "node_modules/fs-extra/lib/util/buffer.js"(exports2, module2) {
    "use strict";
    module2.exports = function(size) {
      if (typeof Buffer.allocUnsafe === "function") {
        try {
          return Buffer.allocUnsafe(size);
        } catch (e) {
          return new Buffer(size);
        }
      }
      return new Buffer(size);
    };
  }
});

// node_modules/fs-extra/lib/copy-sync/copy-sync.js
var require_copy_sync = __commonJS({
  "node_modules/fs-extra/lib/copy-sync/copy-sync.js"(exports2, module2) {
    "use strict";
    var fs2 = require_graceful_fs();
    var path2 = require("path");
    var mkdirpSync = require_mkdirs2().mkdirsSync;
    var utimesSync = require_utimes().utimesMillisSync;
    var stat = require_stat();
    function copySync(src, dest, opts) {
      if (typeof opts === "function") {
        opts = { filter: opts };
      }
      opts = opts || {};
      opts.clobber = "clobber" in opts ? !!opts.clobber : true;
      opts.overwrite = "overwrite" in opts ? !!opts.overwrite : opts.clobber;
      if (opts.preserveTimestamps && process.arch === "ia32") {
        console.warn(`fs-extra: Using the preserveTimestamps option in 32-bit node is not recommended;

    see https://github.com/jprichardson/node-fs-extra/issues/269`);
      }
      const { srcStat, destStat } = stat.checkPathsSync(src, dest, "copy");
      stat.checkParentPathsSync(src, srcStat, dest, "copy");
      return handleFilterAndCopy(destStat, src, dest, opts);
    }
    function handleFilterAndCopy(destStat, src, dest, opts) {
      if (opts.filter && !opts.filter(src, dest)) return;
      const destParent = path2.dirname(dest);
      if (!fs2.existsSync(destParent)) mkdirpSync(destParent);
      return startCopy(destStat, src, dest, opts);
    }
    function startCopy(destStat, src, dest, opts) {
      if (opts.filter && !opts.filter(src, dest)) return;
      return getStats(destStat, src, dest, opts);
    }
    function getStats(destStat, src, dest, opts) {
      const statSync = opts.dereference ? fs2.statSync : fs2.lstatSync;
      const srcStat = statSync(src);
      if (srcStat.isDirectory()) return onDir(srcStat, destStat, src, dest, opts);
      else if (srcStat.isFile() || srcStat.isCharacterDevice() || srcStat.isBlockDevice()) return onFile(srcStat, destStat, src, dest, opts);
      else if (srcStat.isSymbolicLink()) return onLink(destStat, src, dest, opts);
    }
    function onFile(srcStat, destStat, src, dest, opts) {
      if (!destStat) return copyFile(srcStat, src, dest, opts);
      return mayCopyFile(srcStat, src, dest, opts);
    }
    function mayCopyFile(srcStat, src, dest, opts) {
      if (opts.overwrite) {
        fs2.unlinkSync(dest);
        return copyFile(srcStat, src, dest, opts);
      } else if (opts.errorOnExist) {
        throw new Error(`'${dest}' already exists`);
      }
    }
    function copyFile(srcStat, src, dest, opts) {
      if (typeof fs2.copyFileSync === "function") {
        fs2.copyFileSync(src, dest);
        fs2.chmodSync(dest, srcStat.mode);
        if (opts.preserveTimestamps) {
          return utimesSync(dest, srcStat.atime, srcStat.mtime);
        }
        return;
      }
      return copyFileFallback(srcStat, src, dest, opts);
    }
    function copyFileFallback(srcStat, src, dest, opts) {
      const BUF_LENGTH = 64 * 1024;
      const _buff = require_buffer()(BUF_LENGTH);
      const fdr = fs2.openSync(src, "r");
      const fdw = fs2.openSync(dest, "w", srcStat.mode);
      let pos = 0;
      while (pos < srcStat.size) {
        const bytesRead = fs2.readSync(fdr, _buff, 0, BUF_LENGTH, pos);
        fs2.writeSync(fdw, _buff, 0, bytesRead);
        pos += bytesRead;
      }
      if (opts.preserveTimestamps) fs2.futimesSync(fdw, srcStat.atime, srcStat.mtime);
      fs2.closeSync(fdr);
      fs2.closeSync(fdw);
    }
    function onDir(srcStat, destStat, src, dest, opts) {
      if (!destStat) return mkDirAndCopy(srcStat, src, dest, opts);
      if (destStat && !destStat.isDirectory()) {
        throw new Error(`Cannot overwrite non-directory '${dest}' with directory '${src}'.`);
      }
      return copyDir(src, dest, opts);
    }
    function mkDirAndCopy(srcStat, src, dest, opts) {
      fs2.mkdirSync(dest);
      copyDir(src, dest, opts);
      return fs2.chmodSync(dest, srcStat.mode);
    }
    function copyDir(src, dest, opts) {
      fs2.readdirSync(src).forEach((item) => copyDirItem(item, src, dest, opts));
    }
    function copyDirItem(item, src, dest, opts) {
      const srcItem = path2.join(src, item);
      const destItem = path2.join(dest, item);
      const { destStat } = stat.checkPathsSync(srcItem, destItem, "copy");
      return startCopy(destStat, srcItem, destItem, opts);
    }
    function onLink(destStat, src, dest, opts) {
      let resolvedSrc = fs2.readlinkSync(src);
      if (opts.dereference) {
        resolvedSrc = path2.resolve(process.cwd(), resolvedSrc);
      }
      if (!destStat) {
        return fs2.symlinkSync(resolvedSrc, dest);
      } else {
        let resolvedDest;
        try {
          resolvedDest = fs2.readlinkSync(dest);
        } catch (err) {
          if (err.code === "EINVAL" || err.code === "UNKNOWN") return fs2.symlinkSync(resolvedSrc, dest);
          throw err;
        }
        if (opts.dereference) {
          resolvedDest = path2.resolve(process.cwd(), resolvedDest);
        }
        if (stat.isSrcSubdir(resolvedSrc, resolvedDest)) {
          throw new Error(`Cannot copy '${resolvedSrc}' to a subdirectory of itself, '${resolvedDest}'.`);
        }
        if (fs2.statSync(dest).isDirectory() && stat.isSrcSubdir(resolvedDest, resolvedSrc)) {
          throw new Error(`Cannot overwrite '${resolvedDest}' with '${resolvedSrc}'.`);
        }
        return copyLink(resolvedSrc, dest);
      }
    }
    function copyLink(resolvedSrc, dest) {
      fs2.unlinkSync(dest);
      return fs2.symlinkSync(resolvedSrc, dest);
    }
    module2.exports = copySync;
  }
});

// node_modules/fs-extra/lib/copy-sync/index.js
var require_copy_sync2 = __commonJS({
  "node_modules/fs-extra/lib/copy-sync/index.js"(exports2, module2) {
    "use strict";
    module2.exports = {
      copySync: require_copy_sync()
    };
  }
});

// node_modules/fs-extra/lib/path-exists/index.js
var require_path_exists = __commonJS({
  "node_modules/fs-extra/lib/path-exists/index.js"(exports2, module2) {
    "use strict";
    var u = require_universalify().fromPromise;
    var fs2 = require_fs();
    function pathExists(path2) {
      return fs2.access(path2).then(() => true).catch(() => false);
    }
    module2.exports = {
      pathExists: u(pathExists),
      pathExistsSync: fs2.existsSync
    };
  }
});

// node_modules/fs-extra/lib/copy/copy.js
var require_copy = __commonJS({
  "node_modules/fs-extra/lib/copy/copy.js"(exports2, module2) {
    "use strict";
    var fs2 = require_graceful_fs();
    var path2 = require("path");
    var mkdirp = require_mkdirs2().mkdirs;
    var pathExists = require_path_exists().pathExists;
    var utimes = require_utimes().utimesMillis;
    var stat = require_stat();
    function copy(src, dest, opts, cb) {
      if (typeof opts === "function" && !cb) {
        cb = opts;
        opts = {};
      } else if (typeof opts === "function") {
        opts = { filter: opts };
      }
      cb = cb || function() {
      };
      opts = opts || {};
      opts.clobber = "clobber" in opts ? !!opts.clobber : true;
      opts.overwrite = "overwrite" in opts ? !!opts.overwrite : opts.clobber;
      if (opts.preserveTimestamps && process.arch === "ia32") {
        console.warn(`fs-extra: Using the preserveTimestamps option in 32-bit node is not recommended;

    see https://github.com/jprichardson/node-fs-extra/issues/269`);
      }
      stat.checkPaths(src, dest, "copy", (err, stats) => {
        if (err) return cb(err);
        const { srcStat, destStat } = stats;
        stat.checkParentPaths(src, srcStat, dest, "copy", (err2) => {
          if (err2) return cb(err2);
          if (opts.filter) return handleFilter(checkParentDir, destStat, src, dest, opts, cb);
          return checkParentDir(destStat, src, dest, opts, cb);
        });
      });
    }
    function checkParentDir(destStat, src, dest, opts, cb) {
      const destParent = path2.dirname(dest);
      pathExists(destParent, (err, dirExists) => {
        if (err) return cb(err);
        if (dirExists) return startCopy(destStat, src, dest, opts, cb);
        mkdirp(destParent, (err2) => {
          if (err2) return cb(err2);
          return startCopy(destStat, src, dest, opts, cb);
        });
      });
    }
    function handleFilter(onInclude, destStat, src, dest, opts, cb) {
      Promise.resolve(opts.filter(src, dest)).then((include) => {
        if (include) return onInclude(destStat, src, dest, opts, cb);
        return cb();
      }, (error) => cb(error));
    }
    function startCopy(destStat, src, dest, opts, cb) {
      if (opts.filter) return handleFilter(getStats, destStat, src, dest, opts, cb);
      return getStats(destStat, src, dest, opts, cb);
    }
    function getStats(destStat, src, dest, opts, cb) {
      const stat2 = opts.dereference ? fs2.stat : fs2.lstat;
      stat2(src, (err, srcStat) => {
        if (err) return cb(err);
        if (srcStat.isDirectory()) return onDir(srcStat, destStat, src, dest, opts, cb);
        else if (srcStat.isFile() || srcStat.isCharacterDevice() || srcStat.isBlockDevice()) return onFile(srcStat, destStat, src, dest, opts, cb);
        else if (srcStat.isSymbolicLink()) return onLink(destStat, src, dest, opts, cb);
      });
    }
    function onFile(srcStat, destStat, src, dest, opts, cb) {
      if (!destStat) return copyFile(srcStat, src, dest, opts, cb);
      return mayCopyFile(srcStat, src, dest, opts, cb);
    }
    function mayCopyFile(srcStat, src, dest, opts, cb) {
      if (opts.overwrite) {
        fs2.unlink(dest, (err) => {
          if (err) return cb(err);
          return copyFile(srcStat, src, dest, opts, cb);
        });
      } else if (opts.errorOnExist) {
        return cb(new Error(`'${dest}' already exists`));
      } else return cb();
    }
    function copyFile(srcStat, src, dest, opts, cb) {
      if (typeof fs2.copyFile === "function") {
        return fs2.copyFile(src, dest, (err) => {
          if (err) return cb(err);
          return setDestModeAndTimestamps(srcStat, dest, opts, cb);
        });
      }
      return copyFileFallback(srcStat, src, dest, opts, cb);
    }
    function copyFileFallback(srcStat, src, dest, opts, cb) {
      const rs = fs2.createReadStream(src);
      rs.on("error", (err) => cb(err)).once("open", () => {
        const ws = fs2.createWriteStream(dest, { mode: srcStat.mode });
        ws.on("error", (err) => cb(err)).on("open", () => rs.pipe(ws)).once("close", () => setDestModeAndTimestamps(srcStat, dest, opts, cb));
      });
    }
    function setDestModeAndTimestamps(srcStat, dest, opts, cb) {
      fs2.chmod(dest, srcStat.mode, (err) => {
        if (err) return cb(err);
        if (opts.preserveTimestamps) {
          return utimes(dest, srcStat.atime, srcStat.mtime, cb);
        }
        return cb();
      });
    }
    function onDir(srcStat, destStat, src, dest, opts, cb) {
      if (!destStat) return mkDirAndCopy(srcStat, src, dest, opts, cb);
      if (destStat && !destStat.isDirectory()) {
        return cb(new Error(`Cannot overwrite non-directory '${dest}' with directory '${src}'.`));
      }
      return copyDir(src, dest, opts, cb);
    }
    function mkDirAndCopy(srcStat, src, dest, opts, cb) {
      fs2.mkdir(dest, (err) => {
        if (err) return cb(err);
        copyDir(src, dest, opts, (err2) => {
          if (err2) return cb(err2);
          return fs2.chmod(dest, srcStat.mode, cb);
        });
      });
    }
    function copyDir(src, dest, opts, cb) {
      fs2.readdir(src, (err, items) => {
        if (err) return cb(err);
        return copyDirItems(items, src, dest, opts, cb);
      });
    }
    function copyDirItems(items, src, dest, opts, cb) {
      const item = items.pop();
      if (!item) return cb();
      return copyDirItem(items, item, src, dest, opts, cb);
    }
    function copyDirItem(items, item, src, dest, opts, cb) {
      const srcItem = path2.join(src, item);
      const destItem = path2.join(dest, item);
      stat.checkPaths(srcItem, destItem, "copy", (err, stats) => {
        if (err) return cb(err);
        const { destStat } = stats;
        startCopy(destStat, srcItem, destItem, opts, (err2) => {
          if (err2) return cb(err2);
          return copyDirItems(items, src, dest, opts, cb);
        });
      });
    }
    function onLink(destStat, src, dest, opts, cb) {
      fs2.readlink(src, (err, resolvedSrc) => {
        if (err) return cb(err);
        if (opts.dereference) {
          resolvedSrc = path2.resolve(process.cwd(), resolvedSrc);
        }
        if (!destStat) {
          return fs2.symlink(resolvedSrc, dest, cb);
        } else {
          fs2.readlink(dest, (err2, resolvedDest) => {
            if (err2) {
              if (err2.code === "EINVAL" || err2.code === "UNKNOWN") return fs2.symlink(resolvedSrc, dest, cb);
              return cb(err2);
            }
            if (opts.dereference) {
              resolvedDest = path2.resolve(process.cwd(), resolvedDest);
            }
            if (stat.isSrcSubdir(resolvedSrc, resolvedDest)) {
              return cb(new Error(`Cannot copy '${resolvedSrc}' to a subdirectory of itself, '${resolvedDest}'.`));
            }
            if (destStat.isDirectory() && stat.isSrcSubdir(resolvedDest, resolvedSrc)) {
              return cb(new Error(`Cannot overwrite '${resolvedDest}' with '${resolvedSrc}'.`));
            }
            return copyLink(resolvedSrc, dest, cb);
          });
        }
      });
    }
    function copyLink(resolvedSrc, dest, cb) {
      fs2.unlink(dest, (err) => {
        if (err) return cb(err);
        return fs2.symlink(resolvedSrc, dest, cb);
      });
    }
    module2.exports = copy;
  }
});

// node_modules/fs-extra/lib/copy/index.js
var require_copy2 = __commonJS({
  "node_modules/fs-extra/lib/copy/index.js"(exports2, module2) {
    "use strict";
    var u = require_universalify().fromCallback;
    module2.exports = {
      copy: u(require_copy())
    };
  }
});

// node_modules/fs-extra/lib/remove/rimraf.js
var require_rimraf = __commonJS({
  "node_modules/fs-extra/lib/remove/rimraf.js"(exports2, module2) {
    "use strict";
    var fs2 = require_graceful_fs();
    var path2 = require("path");
    var assert = require("assert");
    var isWindows = process.platform === "win32";
    function defaults(options) {
      const methods = [
        "unlink",
        "chmod",
        "stat",
        "lstat",
        "rmdir",
        "readdir"
      ];
      methods.forEach((m) => {
        options[m] = options[m] || fs2[m];
        m = m + "Sync";
        options[m] = options[m] || fs2[m];
      });
      options.maxBusyTries = options.maxBusyTries || 3;
    }
    function rimraf(p, options, cb) {
      let busyTries = 0;
      if (typeof options === "function") {
        cb = options;
        options = {};
      }
      assert(p, "rimraf: missing path");
      assert.strictEqual(typeof p, "string", "rimraf: path should be a string");
      assert.strictEqual(typeof cb, "function", "rimraf: callback function required");
      assert(options, "rimraf: invalid options argument provided");
      assert.strictEqual(typeof options, "object", "rimraf: options should be object");
      defaults(options);
      rimraf_(p, options, function CB(er) {
        if (er) {
          if ((er.code === "EBUSY" || er.code === "ENOTEMPTY" || er.code === "EPERM") && busyTries < options.maxBusyTries) {
            busyTries++;
            const time = busyTries * 100;
            return setTimeout(() => rimraf_(p, options, CB), time);
          }
          if (er.code === "ENOENT") er = null;
        }
        cb(er);
      });
    }
    function rimraf_(p, options, cb) {
      assert(p);
      assert(options);
      assert(typeof cb === "function");
      options.lstat(p, (er, st) => {
        if (er && er.code === "ENOENT") {
          return cb(null);
        }
        if (er && er.code === "EPERM" && isWindows) {
          return fixWinEPERM(p, options, er, cb);
        }
        if (st && st.isDirectory()) {
          return rmdir(p, options, er, cb);
        }
        options.unlink(p, (er2) => {
          if (er2) {
            if (er2.code === "ENOENT") {
              return cb(null);
            }
            if (er2.code === "EPERM") {
              return isWindows ? fixWinEPERM(p, options, er2, cb) : rmdir(p, options, er2, cb);
            }
            if (er2.code === "EISDIR") {
              return rmdir(p, options, er2, cb);
            }
          }
          return cb(er2);
        });
      });
    }
    function fixWinEPERM(p, options, er, cb) {
      assert(p);
      assert(options);
      assert(typeof cb === "function");
      if (er) {
        assert(er instanceof Error);
      }
      options.chmod(p, 438, (er2) => {
        if (er2) {
          cb(er2.code === "ENOENT" ? null : er);
        } else {
          options.stat(p, (er3, stats) => {
            if (er3) {
              cb(er3.code === "ENOENT" ? null : er);
            } else if (stats.isDirectory()) {
              rmdir(p, options, er, cb);
            } else {
              options.unlink(p, cb);
            }
          });
        }
      });
    }
    function fixWinEPERMSync(p, options, er) {
      let stats;
      assert(p);
      assert(options);
      if (er) {
        assert(er instanceof Error);
      }
      try {
        options.chmodSync(p, 438);
      } catch (er2) {
        if (er2.code === "ENOENT") {
          return;
        } else {
          throw er;
        }
      }
      try {
        stats = options.statSync(p);
      } catch (er3) {
        if (er3.code === "ENOENT") {
          return;
        } else {
          throw er;
        }
      }
      if (stats.isDirectory()) {
        rmdirSync(p, options, er);
      } else {
        options.unlinkSync(p);
      }
    }
    function rmdir(p, options, originalEr, cb) {
      assert(p);
      assert(options);
      if (originalEr) {
        assert(originalEr instanceof Error);
      }
      assert(typeof cb === "function");
      options.rmdir(p, (er) => {
        if (er && (er.code === "ENOTEMPTY" || er.code === "EEXIST" || er.code === "EPERM")) {
          rmkids(p, options, cb);
        } else if (er && er.code === "ENOTDIR") {
          cb(originalEr);
        } else {
          cb(er);
        }
      });
    }
    function rmkids(p, options, cb) {
      assert(p);
      assert(options);
      assert(typeof cb === "function");
      options.readdir(p, (er, files) => {
        if (er) return cb(er);
        let n = files.length;
        let errState;
        if (n === 0) return options.rmdir(p, cb);
        files.forEach((f) => {
          rimraf(path2.join(p, f), options, (er2) => {
            if (errState) {
              return;
            }
            if (er2) return cb(errState = er2);
            if (--n === 0) {
              options.rmdir(p, cb);
            }
          });
        });
      });
    }
    function rimrafSync(p, options) {
      let st;
      options = options || {};
      defaults(options);
      assert(p, "rimraf: missing path");
      assert.strictEqual(typeof p, "string", "rimraf: path should be a string");
      assert(options, "rimraf: missing options");
      assert.strictEqual(typeof options, "object", "rimraf: options should be object");
      try {
        st = options.lstatSync(p);
      } catch (er) {
        if (er.code === "ENOENT") {
          return;
        }
        if (er.code === "EPERM" && isWindows) {
          fixWinEPERMSync(p, options, er);
        }
      }
      try {
        if (st && st.isDirectory()) {
          rmdirSync(p, options, null);
        } else {
          options.unlinkSync(p);
        }
      } catch (er) {
        if (er.code === "ENOENT") {
          return;
        } else if (er.code === "EPERM") {
          return isWindows ? fixWinEPERMSync(p, options, er) : rmdirSync(p, options, er);
        } else if (er.code !== "EISDIR") {
          throw er;
        }
        rmdirSync(p, options, er);
      }
    }
    function rmdirSync(p, options, originalEr) {
      assert(p);
      assert(options);
      if (originalEr) {
        assert(originalEr instanceof Error);
      }
      try {
        options.rmdirSync(p);
      } catch (er) {
        if (er.code === "ENOTDIR") {
          throw originalEr;
        } else if (er.code === "ENOTEMPTY" || er.code === "EEXIST" || er.code === "EPERM") {
          rmkidsSync(p, options);
        } else if (er.code !== "ENOENT") {
          throw er;
        }
      }
    }
    function rmkidsSync(p, options) {
      assert(p);
      assert(options);
      options.readdirSync(p).forEach((f) => rimrafSync(path2.join(p, f), options));
      if (isWindows) {
        const startTime = Date.now();
        do {
          try {
            const ret = options.rmdirSync(p, options);
            return ret;
          } catch (er) {
          }
        } while (Date.now() - startTime < 500);
      } else {
        const ret = options.rmdirSync(p, options);
        return ret;
      }
    }
    module2.exports = rimraf;
    rimraf.sync = rimrafSync;
  }
});

// node_modules/fs-extra/lib/remove/index.js
var require_remove = __commonJS({
  "node_modules/fs-extra/lib/remove/index.js"(exports2, module2) {
    "use strict";
    var u = require_universalify().fromCallback;
    var rimraf = require_rimraf();
    module2.exports = {
      remove: u(rimraf),
      removeSync: rimraf.sync
    };
  }
});

// node_modules/fs-extra/lib/empty/index.js
var require_empty = __commonJS({
  "node_modules/fs-extra/lib/empty/index.js"(exports2, module2) {
    "use strict";
    var u = require_universalify().fromCallback;
    var fs2 = require_graceful_fs();
    var path2 = require("path");
    var mkdir = require_mkdirs2();
    var remove2 = require_remove();
    var emptyDir = u(function emptyDir2(dir, callback) {
      callback = callback || function() {
      };
      fs2.readdir(dir, (err, items) => {
        if (err) return mkdir.mkdirs(dir, callback);
        items = items.map((item) => path2.join(dir, item));
        deleteItem();
        function deleteItem() {
          const item = items.pop();
          if (!item) return callback();
          remove2.remove(item, (err2) => {
            if (err2) return callback(err2);
            deleteItem();
          });
        }
      });
    });
    function emptyDirSync(dir) {
      let items;
      try {
        items = fs2.readdirSync(dir);
      } catch (err) {
        return mkdir.mkdirsSync(dir);
      }
      items.forEach((item) => {
        item = path2.join(dir, item);
        remove2.removeSync(item);
      });
    }
    module2.exports = {
      emptyDirSync,
      emptydirSync: emptyDirSync,
      emptyDir,
      emptydir: emptyDir
    };
  }
});

// node_modules/fs-extra/lib/ensure/file.js
var require_file = __commonJS({
  "node_modules/fs-extra/lib/ensure/file.js"(exports2, module2) {
    "use strict";
    var u = require_universalify().fromCallback;
    var path2 = require("path");
    var fs2 = require_graceful_fs();
    var mkdir = require_mkdirs2();
    var pathExists = require_path_exists().pathExists;
    function createFile(file, callback) {
      function makeFile() {
        fs2.writeFile(file, "", (err) => {
          if (err) return callback(err);
          callback();
        });
      }
      fs2.stat(file, (err, stats) => {
        if (!err && stats.isFile()) return callback();
        const dir = path2.dirname(file);
        pathExists(dir, (err2, dirExists) => {
          if (err2) return callback(err2);
          if (dirExists) return makeFile();
          mkdir.mkdirs(dir, (err3) => {
            if (err3) return callback(err3);
            makeFile();
          });
        });
      });
    }
    function createFileSync(file) {
      let stats;
      try {
        stats = fs2.statSync(file);
      } catch (e) {
      }
      if (stats && stats.isFile()) return;
      const dir = path2.dirname(file);
      if (!fs2.existsSync(dir)) {
        mkdir.mkdirsSync(dir);
      }
      fs2.writeFileSync(file, "");
    }
    module2.exports = {
      createFile: u(createFile),
      createFileSync
    };
  }
});

// node_modules/fs-extra/lib/ensure/link.js
var require_link = __commonJS({
  "node_modules/fs-extra/lib/ensure/link.js"(exports2, module2) {
    "use strict";
    var u = require_universalify().fromCallback;
    var path2 = require("path");
    var fs2 = require_graceful_fs();
    var mkdir = require_mkdirs2();
    var pathExists = require_path_exists().pathExists;
    function createLink(srcpath, dstpath, callback) {
      function makeLink(srcpath2, dstpath2) {
        fs2.link(srcpath2, dstpath2, (err) => {
          if (err) return callback(err);
          callback(null);
        });
      }
      pathExists(dstpath, (err, destinationExists) => {
        if (err) return callback(err);
        if (destinationExists) return callback(null);
        fs2.lstat(srcpath, (err2) => {
          if (err2) {
            err2.message = err2.message.replace("lstat", "ensureLink");
            return callback(err2);
          }
          const dir = path2.dirname(dstpath);
          pathExists(dir, (err3, dirExists) => {
            if (err3) return callback(err3);
            if (dirExists) return makeLink(srcpath, dstpath);
            mkdir.mkdirs(dir, (err4) => {
              if (err4) return callback(err4);
              makeLink(srcpath, dstpath);
            });
          });
        });
      });
    }
    function createLinkSync(srcpath, dstpath) {
      const destinationExists = fs2.existsSync(dstpath);
      if (destinationExists) return void 0;
      try {
        fs2.lstatSync(srcpath);
      } catch (err) {
        err.message = err.message.replace("lstat", "ensureLink");
        throw err;
      }
      const dir = path2.dirname(dstpath);
      const dirExists = fs2.existsSync(dir);
      if (dirExists) return fs2.linkSync(srcpath, dstpath);
      mkdir.mkdirsSync(dir);
      return fs2.linkSync(srcpath, dstpath);
    }
    module2.exports = {
      createLink: u(createLink),
      createLinkSync
    };
  }
});

// node_modules/fs-extra/lib/ensure/symlink-paths.js
var require_symlink_paths = __commonJS({
  "node_modules/fs-extra/lib/ensure/symlink-paths.js"(exports2, module2) {
    "use strict";
    var path2 = require("path");
    var fs2 = require_graceful_fs();
    var pathExists = require_path_exists().pathExists;
    function symlinkPaths(srcpath, dstpath, callback) {
      if (path2.isAbsolute(srcpath)) {
        return fs2.lstat(srcpath, (err) => {
          if (err) {
            err.message = err.message.replace("lstat", "ensureSymlink");
            return callback(err);
          }
          return callback(null, {
            "toCwd": srcpath,
            "toDst": srcpath
          });
        });
      } else {
        const dstdir = path2.dirname(dstpath);
        const relativeToDst = path2.join(dstdir, srcpath);
        return pathExists(relativeToDst, (err, exists) => {
          if (err) return callback(err);
          if (exists) {
            return callback(null, {
              "toCwd": relativeToDst,
              "toDst": srcpath
            });
          } else {
            return fs2.lstat(srcpath, (err2) => {
              if (err2) {
                err2.message = err2.message.replace("lstat", "ensureSymlink");
                return callback(err2);
              }
              return callback(null, {
                "toCwd": srcpath,
                "toDst": path2.relative(dstdir, srcpath)
              });
            });
          }
        });
      }
    }
    function symlinkPathsSync(srcpath, dstpath) {
      let exists;
      if (path2.isAbsolute(srcpath)) {
        exists = fs2.existsSync(srcpath);
        if (!exists) throw new Error("absolute srcpath does not exist");
        return {
          "toCwd": srcpath,
          "toDst": srcpath
        };
      } else {
        const dstdir = path2.dirname(dstpath);
        const relativeToDst = path2.join(dstdir, srcpath);
        exists = fs2.existsSync(relativeToDst);
        if (exists) {
          return {
            "toCwd": relativeToDst,
            "toDst": srcpath
          };
        } else {
          exists = fs2.existsSync(srcpath);
          if (!exists) throw new Error("relative srcpath does not exist");
          return {
            "toCwd": srcpath,
            "toDst": path2.relative(dstdir, srcpath)
          };
        }
      }
    }
    module2.exports = {
      symlinkPaths,
      symlinkPathsSync
    };
  }
});

// node_modules/fs-extra/lib/ensure/symlink-type.js
var require_symlink_type = __commonJS({
  "node_modules/fs-extra/lib/ensure/symlink-type.js"(exports2, module2) {
    "use strict";
    var fs2 = require_graceful_fs();
    function symlinkType(srcpath, type, callback) {
      callback = typeof type === "function" ? type : callback;
      type = typeof type === "function" ? false : type;
      if (type) return callback(null, type);
      fs2.lstat(srcpath, (err, stats) => {
        if (err) return callback(null, "file");
        type = stats && stats.isDirectory() ? "dir" : "file";
        callback(null, type);
      });
    }
    function symlinkTypeSync(srcpath, type) {
      let stats;
      if (type) return type;
      try {
        stats = fs2.lstatSync(srcpath);
      } catch (e) {
        return "file";
      }
      return stats && stats.isDirectory() ? "dir" : "file";
    }
    module2.exports = {
      symlinkType,
      symlinkTypeSync
    };
  }
});

// node_modules/fs-extra/lib/ensure/symlink.js
var require_symlink = __commonJS({
  "node_modules/fs-extra/lib/ensure/symlink.js"(exports2, module2) {
    "use strict";
    var u = require_universalify().fromCallback;
    var path2 = require("path");
    var fs2 = require_graceful_fs();
    var _mkdirs = require_mkdirs2();
    var mkdirs = _mkdirs.mkdirs;
    var mkdirsSync = _mkdirs.mkdirsSync;
    var _symlinkPaths = require_symlink_paths();
    var symlinkPaths = _symlinkPaths.symlinkPaths;
    var symlinkPathsSync = _symlinkPaths.symlinkPathsSync;
    var _symlinkType = require_symlink_type();
    var symlinkType = _symlinkType.symlinkType;
    var symlinkTypeSync = _symlinkType.symlinkTypeSync;
    var pathExists = require_path_exists().pathExists;
    function createSymlink(srcpath, dstpath, type, callback) {
      callback = typeof type === "function" ? type : callback;
      type = typeof type === "function" ? false : type;
      pathExists(dstpath, (err, destinationExists) => {
        if (err) return callback(err);
        if (destinationExists) return callback(null);
        symlinkPaths(srcpath, dstpath, (err2, relative) => {
          if (err2) return callback(err2);
          srcpath = relative.toDst;
          symlinkType(relative.toCwd, type, (err3, type2) => {
            if (err3) return callback(err3);
            const dir = path2.dirname(dstpath);
            pathExists(dir, (err4, dirExists) => {
              if (err4) return callback(err4);
              if (dirExists) return fs2.symlink(srcpath, dstpath, type2, callback);
              mkdirs(dir, (err5) => {
                if (err5) return callback(err5);
                fs2.symlink(srcpath, dstpath, type2, callback);
              });
            });
          });
        });
      });
    }
    function createSymlinkSync(srcpath, dstpath, type) {
      const destinationExists = fs2.existsSync(dstpath);
      if (destinationExists) return void 0;
      const relative = symlinkPathsSync(srcpath, dstpath);
      srcpath = relative.toDst;
      type = symlinkTypeSync(relative.toCwd, type);
      const dir = path2.dirname(dstpath);
      const exists = fs2.existsSync(dir);
      if (exists) return fs2.symlinkSync(srcpath, dstpath, type);
      mkdirsSync(dir);
      return fs2.symlinkSync(srcpath, dstpath, type);
    }
    module2.exports = {
      createSymlink: u(createSymlink),
      createSymlinkSync
    };
  }
});

// node_modules/fs-extra/lib/ensure/index.js
var require_ensure = __commonJS({
  "node_modules/fs-extra/lib/ensure/index.js"(exports2, module2) {
    "use strict";
    var file = require_file();
    var link = require_link();
    var symlink = require_symlink();
    module2.exports = {
      // file
      createFile: file.createFile,
      createFileSync: file.createFileSync,
      ensureFile: file.createFile,
      ensureFileSync: file.createFileSync,
      // link
      createLink: link.createLink,
      createLinkSync: link.createLinkSync,
      ensureLink: link.createLink,
      ensureLinkSync: link.createLinkSync,
      // symlink
      createSymlink: symlink.createSymlink,
      createSymlinkSync: symlink.createSymlinkSync,
      ensureSymlink: symlink.createSymlink,
      ensureSymlinkSync: symlink.createSymlinkSync
    };
  }
});

// node_modules/jsonfile/index.js
var require_jsonfile = __commonJS({
  "node_modules/jsonfile/index.js"(exports2, module2) {
    var _fs;
    try {
      _fs = require_graceful_fs();
    } catch (_) {
      _fs = require("fs");
    }
    function readFile(file, options, callback) {
      if (callback == null) {
        callback = options;
        options = {};
      }
      if (typeof options === "string") {
        options = { encoding: options };
      }
      options = options || {};
      var fs2 = options.fs || _fs;
      var shouldThrow = true;
      if ("throws" in options) {
        shouldThrow = options.throws;
      }
      fs2.readFile(file, options, function(err, data) {
        if (err) return callback(err);
        data = stripBom(data);
        var obj;
        try {
          obj = JSON.parse(data, options ? options.reviver : null);
        } catch (err2) {
          if (shouldThrow) {
            err2.message = file + ": " + err2.message;
            return callback(err2);
          } else {
            return callback(null, null);
          }
        }
        callback(null, obj);
      });
    }
    function readFileSync(file, options) {
      options = options || {};
      if (typeof options === "string") {
        options = { encoding: options };
      }
      var fs2 = options.fs || _fs;
      var shouldThrow = true;
      if ("throws" in options) {
        shouldThrow = options.throws;
      }
      try {
        var content = fs2.readFileSync(file, options);
        content = stripBom(content);
        return JSON.parse(content, options.reviver);
      } catch (err) {
        if (shouldThrow) {
          err.message = file + ": " + err.message;
          throw err;
        } else {
          return null;
        }
      }
    }
    function stringify(obj, options) {
      var spaces;
      var EOL = "\n";
      if (typeof options === "object" && options !== null) {
        if (options.spaces) {
          spaces = options.spaces;
        }
        if (options.EOL) {
          EOL = options.EOL;
        }
      }
      var str = JSON.stringify(obj, options ? options.replacer : null, spaces);
      return str.replace(/\n/g, EOL) + EOL;
    }
    function writeFile(file, obj, options, callback) {
      if (callback == null) {
        callback = options;
        options = {};
      }
      options = options || {};
      var fs2 = options.fs || _fs;
      var str = "";
      try {
        str = stringify(obj, options);
      } catch (err) {
        if (callback) callback(err, null);
        return;
      }
      fs2.writeFile(file, str, options, callback);
    }
    function writeFileSync(file, obj, options) {
      options = options || {};
      var fs2 = options.fs || _fs;
      var str = stringify(obj, options);
      return fs2.writeFileSync(file, str, options);
    }
    function stripBom(content) {
      if (Buffer.isBuffer(content)) content = content.toString("utf8");
      content = content.replace(/^\uFEFF/, "");
      return content;
    }
    var jsonfile = {
      readFile,
      readFileSync,
      writeFile,
      writeFileSync
    };
    module2.exports = jsonfile;
  }
});

// node_modules/fs-extra/lib/json/jsonfile.js
var require_jsonfile2 = __commonJS({
  "node_modules/fs-extra/lib/json/jsonfile.js"(exports2, module2) {
    "use strict";
    var u = require_universalify().fromCallback;
    var jsonFile = require_jsonfile();
    module2.exports = {
      // jsonfile exports
      readJson: u(jsonFile.readFile),
      readJsonSync: jsonFile.readFileSync,
      writeJson: u(jsonFile.writeFile),
      writeJsonSync: jsonFile.writeFileSync
    };
  }
});

// node_modules/fs-extra/lib/json/output-json.js
var require_output_json = __commonJS({
  "node_modules/fs-extra/lib/json/output-json.js"(exports2, module2) {
    "use strict";
    var path2 = require("path");
    var mkdir = require_mkdirs2();
    var pathExists = require_path_exists().pathExists;
    var jsonFile = require_jsonfile2();
    function outputJson(file, data, options, callback) {
      if (typeof options === "function") {
        callback = options;
        options = {};
      }
      const dir = path2.dirname(file);
      pathExists(dir, (err, itDoes) => {
        if (err) return callback(err);
        if (itDoes) return jsonFile.writeJson(file, data, options, callback);
        mkdir.mkdirs(dir, (err2) => {
          if (err2) return callback(err2);
          jsonFile.writeJson(file, data, options, callback);
        });
      });
    }
    module2.exports = outputJson;
  }
});

// node_modules/fs-extra/lib/json/output-json-sync.js
var require_output_json_sync = __commonJS({
  "node_modules/fs-extra/lib/json/output-json-sync.js"(exports2, module2) {
    "use strict";
    var fs2 = require_graceful_fs();
    var path2 = require("path");
    var mkdir = require_mkdirs2();
    var jsonFile = require_jsonfile2();
    function outputJsonSync(file, data, options) {
      const dir = path2.dirname(file);
      if (!fs2.existsSync(dir)) {
        mkdir.mkdirsSync(dir);
      }
      jsonFile.writeJsonSync(file, data, options);
    }
    module2.exports = outputJsonSync;
  }
});

// node_modules/fs-extra/lib/json/index.js
var require_json = __commonJS({
  "node_modules/fs-extra/lib/json/index.js"(exports2, module2) {
    "use strict";
    var u = require_universalify().fromCallback;
    var jsonFile = require_jsonfile2();
    jsonFile.outputJson = u(require_output_json());
    jsonFile.outputJsonSync = require_output_json_sync();
    jsonFile.outputJSON = jsonFile.outputJson;
    jsonFile.outputJSONSync = jsonFile.outputJsonSync;
    jsonFile.writeJSON = jsonFile.writeJson;
    jsonFile.writeJSONSync = jsonFile.writeJsonSync;
    jsonFile.readJSON = jsonFile.readJson;
    jsonFile.readJSONSync = jsonFile.readJsonSync;
    module2.exports = jsonFile;
  }
});

// node_modules/fs-extra/lib/move-sync/move-sync.js
var require_move_sync = __commonJS({
  "node_modules/fs-extra/lib/move-sync/move-sync.js"(exports2, module2) {
    "use strict";
    var fs2 = require_graceful_fs();
    var path2 = require("path");
    var copySync = require_copy_sync2().copySync;
    var removeSync = require_remove().removeSync;
    var mkdirpSync = require_mkdirs2().mkdirpSync;
    var stat = require_stat();
    function moveSync(src, dest, opts) {
      opts = opts || {};
      const overwrite = opts.overwrite || opts.clobber || false;
      const { srcStat } = stat.checkPathsSync(src, dest, "move");
      stat.checkParentPathsSync(src, srcStat, dest, "move");
      mkdirpSync(path2.dirname(dest));
      return doRename(src, dest, overwrite);
    }
    function doRename(src, dest, overwrite) {
      if (overwrite) {
        removeSync(dest);
        return rename(src, dest, overwrite);
      }
      if (fs2.existsSync(dest)) throw new Error("dest already exists.");
      return rename(src, dest, overwrite);
    }
    function rename(src, dest, overwrite) {
      try {
        fs2.renameSync(src, dest);
      } catch (err) {
        if (err.code !== "EXDEV") throw err;
        return moveAcrossDevice(src, dest, overwrite);
      }
    }
    function moveAcrossDevice(src, dest, overwrite) {
      const opts = {
        overwrite,
        errorOnExist: true
      };
      copySync(src, dest, opts);
      return removeSync(src);
    }
    module2.exports = moveSync;
  }
});

// node_modules/fs-extra/lib/move-sync/index.js
var require_move_sync2 = __commonJS({
  "node_modules/fs-extra/lib/move-sync/index.js"(exports2, module2) {
    "use strict";
    module2.exports = {
      moveSync: require_move_sync()
    };
  }
});

// node_modules/fs-extra/lib/move/move.js
var require_move = __commonJS({
  "node_modules/fs-extra/lib/move/move.js"(exports2, module2) {
    "use strict";
    var fs2 = require_graceful_fs();
    var path2 = require("path");
    var copy = require_copy2().copy;
    var remove2 = require_remove().remove;
    var mkdirp = require_mkdirs2().mkdirp;
    var pathExists = require_path_exists().pathExists;
    var stat = require_stat();
    function move(src, dest, opts, cb) {
      if (typeof opts === "function") {
        cb = opts;
        opts = {};
      }
      const overwrite = opts.overwrite || opts.clobber || false;
      stat.checkPaths(src, dest, "move", (err, stats) => {
        if (err) return cb(err);
        const { srcStat } = stats;
        stat.checkParentPaths(src, srcStat, dest, "move", (err2) => {
          if (err2) return cb(err2);
          mkdirp(path2.dirname(dest), (err3) => {
            if (err3) return cb(err3);
            return doRename(src, dest, overwrite, cb);
          });
        });
      });
    }
    function doRename(src, dest, overwrite, cb) {
      if (overwrite) {
        return remove2(dest, (err) => {
          if (err) return cb(err);
          return rename(src, dest, overwrite, cb);
        });
      }
      pathExists(dest, (err, destExists) => {
        if (err) return cb(err);
        if (destExists) return cb(new Error("dest already exists."));
        return rename(src, dest, overwrite, cb);
      });
    }
    function rename(src, dest, overwrite, cb) {
      fs2.rename(src, dest, (err) => {
        if (!err) return cb();
        if (err.code !== "EXDEV") return cb(err);
        return moveAcrossDevice(src, dest, overwrite, cb);
      });
    }
    function moveAcrossDevice(src, dest, overwrite, cb) {
      const opts = {
        overwrite,
        errorOnExist: true
      };
      copy(src, dest, opts, (err) => {
        if (err) return cb(err);
        return remove2(src, cb);
      });
    }
    module2.exports = move;
  }
});

// node_modules/fs-extra/lib/move/index.js
var require_move2 = __commonJS({
  "node_modules/fs-extra/lib/move/index.js"(exports2, module2) {
    "use strict";
    var u = require_universalify().fromCallback;
    module2.exports = {
      move: u(require_move())
    };
  }
});

// node_modules/fs-extra/lib/output/index.js
var require_output = __commonJS({
  "node_modules/fs-extra/lib/output/index.js"(exports2, module2) {
    "use strict";
    var u = require_universalify().fromCallback;
    var fs2 = require_graceful_fs();
    var path2 = require("path");
    var mkdir = require_mkdirs2();
    var pathExists = require_path_exists().pathExists;
    function outputFile(file, data, encoding, callback) {
      if (typeof encoding === "function") {
        callback = encoding;
        encoding = "utf8";
      }
      const dir = path2.dirname(file);
      pathExists(dir, (err, itDoes) => {
        if (err) return callback(err);
        if (itDoes) return fs2.writeFile(file, data, encoding, callback);
        mkdir.mkdirs(dir, (err2) => {
          if (err2) return callback(err2);
          fs2.writeFile(file, data, encoding, callback);
        });
      });
    }
    function outputFileSync(file, ...args) {
      const dir = path2.dirname(file);
      if (fs2.existsSync(dir)) {
        return fs2.writeFileSync(file, ...args);
      }
      mkdir.mkdirsSync(dir);
      fs2.writeFileSync(file, ...args);
    }
    module2.exports = {
      outputFile: u(outputFile),
      outputFileSync
    };
  }
});

// node_modules/fs-extra/lib/index.js
var require_lib2 = __commonJS({
  "node_modules/fs-extra/lib/index.js"(exports2, module2) {
    "use strict";
    module2.exports = Object.assign(
      {},
      // Export promiseified graceful-fs:
      require_fs(),
      // Export extra methods:
      require_copy_sync2(),
      require_copy2(),
      require_empty(),
      require_ensure(),
      require_json(),
      require_mkdirs2(),
      require_move_sync2(),
      require_move2(),
      require_output(),
      require_path_exists(),
      require_remove()
    );
    var fs2 = require("fs");
    if (Object.getOwnPropertyDescriptor(fs2, "promises")) {
      Object.defineProperty(module2.exports, "promises", {
        get() {
          return fs2.promises;
        }
      });
    }
  }
});

// node_modules/streamroller/lib/now.js
var require_now = __commonJS({
  "node_modules/streamroller/lib/now.js"(exports2, module2) {
    module2.exports = () => /* @__PURE__ */ new Date();
  }
});

// node_modules/streamroller/lib/fileNameFormatter.js
var require_fileNameFormatter = __commonJS({
  "node_modules/streamroller/lib/fileNameFormatter.js"(exports2, module2) {
    var debug = require_src()("streamroller:fileNameFormatter");
    var path2 = require("path");
    var ZIP_EXT = ".gz";
    var DEFAULT_FILENAME_SEP = ".";
    module2.exports = ({
      file,
      keepFileExt,
      needsIndex,
      alwaysIncludeDate,
      compress,
      fileNameSep
    }) => {
      let FILENAME_SEP = fileNameSep || DEFAULT_FILENAME_SEP;
      const dirAndName = path2.join(file.dir, file.name);
      const ext = (f) => f + file.ext;
      const index = (f, i, d) => (needsIndex || !d) && i ? f + FILENAME_SEP + i : f;
      const date = (f, i, d) => {
        return (i > 0 || alwaysIncludeDate) && d ? f + FILENAME_SEP + d : f;
      };
      const gzip = (f, i) => i && compress ? f + ZIP_EXT : f;
      const parts = keepFileExt ? [date, index, ext, gzip] : [ext, date, index, gzip];
      return ({ date: date2, index: index2 }) => {
        debug(`_formatFileName: date=${date2}, index=${index2}`);
        return parts.reduce(
          (filename, part) => part(filename, index2, date2),
          dirAndName
        );
      };
    };
  }
});

// node_modules/streamroller/lib/fileNameParser.js
var require_fileNameParser = __commonJS({
  "node_modules/streamroller/lib/fileNameParser.js"(exports2, module2) {
    var debug = require_src()("streamroller:fileNameParser");
    var ZIP_EXT = ".gz";
    var format = require_lib();
    var DEFAULT_FILENAME_SEP = ".";
    module2.exports = ({ file, keepFileExt, pattern, fileNameSep }) => {
      let FILENAME_SEP = fileNameSep || DEFAULT_FILENAME_SEP;
      const zip = (f, p) => {
        if (f.endsWith(ZIP_EXT)) {
          debug("it is gzipped");
          p.isCompressed = true;
          return f.slice(0, -1 * ZIP_EXT.length);
        }
        return f;
      };
      const __NOT_MATCHING__ = "__NOT_MATCHING__";
      const extAtEnd = (f) => {
        if (f.startsWith(file.name) && f.endsWith(file.ext)) {
          debug("it starts and ends with the right things");
          return f.slice(file.name.length + 1, -1 * file.ext.length);
        }
        return __NOT_MATCHING__;
      };
      const extInMiddle = (f) => {
        if (f.startsWith(file.base)) {
          debug("it starts with the right things");
          return f.slice(file.base.length + 1);
        }
        return __NOT_MATCHING__;
      };
      const dateAndIndex = (f, p) => {
        const items = f.split(FILENAME_SEP);
        let indexStr = items[items.length - 1];
        debug("items: ", items, ", indexStr: ", indexStr);
        let dateStr = f;
        if (indexStr !== void 0 && indexStr.match(/^\d+$/)) {
          dateStr = f.slice(0, -1 * (indexStr.length + 1));
          debug(`dateStr is ${dateStr}`);
          if (pattern && !dateStr) {
            dateStr = indexStr;
            indexStr = "0";
          }
        } else {
          indexStr = "0";
        }
        try {
          const date = format.parse(pattern, dateStr, new Date(0, 0));
          if (format.asString(pattern, date) !== dateStr) return f;
          p.index = parseInt(indexStr, 10);
          p.date = dateStr;
          p.timestamp = date.getTime();
          return "";
        } catch (e) {
          debug(`Problem parsing ${dateStr} as ${pattern}, error was: `, e);
          return f;
        }
      };
      const index = (f, p) => {
        if (f.match(/^\d+$/)) {
          debug("it has an index");
          p.index = parseInt(f, 10);
          return "";
        }
        return f;
      };
      let parts = [
        zip,
        keepFileExt ? extAtEnd : extInMiddle,
        pattern ? dateAndIndex : index
      ];
      return (filename) => {
        let result = { filename, index: 0, isCompressed: false };
        let whatsLeftOver = parts.reduce(
          (remains, part) => part(remains, result),
          filename
        );
        return whatsLeftOver ? null : result;
      };
    };
  }
});

// node_modules/streamroller/lib/moveAndMaybeCompressFile.js
var require_moveAndMaybeCompressFile = __commonJS({
  "node_modules/streamroller/lib/moveAndMaybeCompressFile.js"(exports2, module2) {
    var debug = require_src()("streamroller:moveAndMaybeCompressFile");
    var fs2 = require_lib2();
    var zlib = require("zlib");
    var _parseOption = function(rawOptions) {
      const defaultOptions = {
        mode: parseInt("0600", 8),
        compress: false
      };
      const options = Object.assign({}, defaultOptions, rawOptions);
      debug(`_parseOption: moveAndMaybeCompressFile called with option=${JSON.stringify(options)}`);
      return options;
    };
    var moveAndMaybeCompressFile = async (sourceFilePath, targetFilePath, options) => {
      options = _parseOption(options);
      if (sourceFilePath === targetFilePath) {
        debug(`moveAndMaybeCompressFile: source and target are the same, not doing anything`);
        return;
      }
      if (await fs2.pathExists(sourceFilePath)) {
        debug(
          `moveAndMaybeCompressFile: moving file from ${sourceFilePath} to ${targetFilePath} ${options.compress ? "with" : "without"} compress`
        );
        if (options.compress) {
          await new Promise((resolve, reject) => {
            let isCreated = false;
            const writeStream = fs2.createWriteStream(targetFilePath, { mode: options.mode, flags: "wx" }).on("open", () => {
              isCreated = true;
              const readStream = fs2.createReadStream(sourceFilePath).on("open", () => {
                readStream.pipe(zlib.createGzip()).pipe(writeStream);
              }).on("error", (e) => {
                debug(`moveAndMaybeCompressFile: error reading ${sourceFilePath}`, e);
                writeStream.destroy(e);
              });
            }).on("finish", () => {
              debug(`moveAndMaybeCompressFile: finished compressing ${targetFilePath}, deleting ${sourceFilePath}`);
              fs2.unlink(sourceFilePath).then(resolve).catch((e) => {
                debug(`moveAndMaybeCompressFile: error deleting ${sourceFilePath}, truncating instead`, e);
                fs2.truncate(sourceFilePath).then(resolve).catch((e2) => {
                  debug(`moveAndMaybeCompressFile: error truncating ${sourceFilePath}`, e2);
                  reject(e2);
                });
              });
            }).on("error", (e) => {
              if (!isCreated) {
                debug(`moveAndMaybeCompressFile: error creating ${targetFilePath}`, e);
                reject(e);
              } else {
                debug(`moveAndMaybeCompressFile: error writing ${targetFilePath}, deleting`, e);
                fs2.unlink(targetFilePath).then(() => {
                  reject(e);
                }).catch((e2) => {
                  debug(`moveAndMaybeCompressFile: error deleting ${targetFilePath}`, e2);
                  reject(e2);
                });
              }
            });
          }).catch(() => {
          });
        } else {
          debug(`moveAndMaybeCompressFile: renaming ${sourceFilePath} to ${targetFilePath}`);
          try {
            await fs2.move(sourceFilePath, targetFilePath, { overwrite: true });
          } catch (e) {
            debug(`moveAndMaybeCompressFile: error renaming ${sourceFilePath} to ${targetFilePath}`, e);
            if (e.code !== "ENOENT") {
              debug(`moveAndMaybeCompressFile: trying copy+truncate instead`);
              try {
                await fs2.copy(sourceFilePath, targetFilePath, { overwrite: true });
                await fs2.truncate(sourceFilePath);
              } catch (e2) {
                debug(`moveAndMaybeCompressFile: error copy+truncate`, e2);
              }
            }
          }
        }
      }
    };
    module2.exports = moveAndMaybeCompressFile;
  }
});

// node_modules/streamroller/lib/RollingFileWriteStream.js
var require_RollingFileWriteStream = __commonJS({
  "node_modules/streamroller/lib/RollingFileWriteStream.js"(exports2, module2) {
    var debug = require_src()("streamroller:RollingFileWriteStream");
    var fs2 = require_lib2();
    var path2 = require("path");
    var os = require("os");
    var newNow = require_now();
    var format = require_lib();
    var { Writable } = require("stream");
    var fileNameFormatter = require_fileNameFormatter();
    var fileNameParser = require_fileNameParser();
    var moveAndMaybeCompressFile = require_moveAndMaybeCompressFile();
    var deleteFiles = (fileNames) => {
      debug(`deleteFiles: files to delete: ${fileNames}`);
      return Promise.all(fileNames.map((f) => fs2.unlink(f).catch((e) => {
        debug(`deleteFiles: error when unlinking ${f}, ignoring. Error was ${e}`);
      })));
    };
    var RollingFileWriteStream = class extends Writable {
      /**
       * Create a RollingFileWriteStream
       * @constructor
       * @param {string} filePath - The file path to write.
       * @param {object} options - The extra options
       * @param {number} options.numToKeep - The max numbers of files to keep.
       * @param {number} options.maxSize - The maxSize one file can reach. Unit is Byte.
       *                                   This should be more than 1024. The default is 0.
       *                                   If not specified or 0, then no log rolling will happen.
       * @param {string} options.mode - The mode of the files. The default is '0600'. Refer to stream.writable for more.
       * @param {string} options.flags - The default is 'a'. Refer to stream.flags for more.
       * @param {boolean} options.compress - Whether to compress backup files.
       * @param {boolean} options.keepFileExt - Whether to keep the file extension.
       * @param {string} options.pattern - The date string pattern in the file name.
       * @param {boolean} options.alwaysIncludePattern - Whether to add date to the name of the first file.
       */
      constructor(filePath, options) {
        debug(`constructor: creating RollingFileWriteStream. path=${filePath}`);
        if (typeof filePath !== "string" || filePath.length === 0) {
          throw new Error(`Invalid filename: ${filePath}`);
        } else if (filePath.endsWith(path2.sep)) {
          throw new Error(`Filename is a directory: ${filePath}`);
        } else if (filePath.indexOf(`~${path2.sep}`) === 0) {
          filePath = filePath.replace("~", os.homedir());
        }
        super(options);
        this.options = this._parseOption(options);
        this.fileObject = path2.parse(filePath);
        if (this.fileObject.dir === "") {
          this.fileObject = path2.parse(path2.join(process.cwd(), filePath));
        }
        this.fileFormatter = fileNameFormatter({
          file: this.fileObject,
          alwaysIncludeDate: this.options.alwaysIncludePattern,
          needsIndex: this.options.maxSize < Number.MAX_SAFE_INTEGER,
          compress: this.options.compress,
          keepFileExt: this.options.keepFileExt,
          fileNameSep: this.options.fileNameSep
        });
        this.fileNameParser = fileNameParser({
          file: this.fileObject,
          keepFileExt: this.options.keepFileExt,
          pattern: this.options.pattern,
          fileNameSep: this.options.fileNameSep
        });
        this.state = {
          currentSize: 0
        };
        if (this.options.pattern) {
          this.state.currentDate = format(this.options.pattern, newNow());
        }
        this.filename = this.fileFormatter({
          index: 0,
          date: this.state.currentDate
        });
        if (["a", "a+", "as", "as+"].includes(this.options.flags)) {
          this._setExistingSizeAndDate();
        }
        debug(
          `constructor: create new file ${this.filename}, state=${JSON.stringify(
            this.state
          )}`
        );
        this._renewWriteStream();
      }
      _setExistingSizeAndDate() {
        try {
          const stats = fs2.statSync(this.filename);
          this.state.currentSize = stats.size;
          if (this.options.pattern) {
            this.state.currentDate = format(this.options.pattern, stats.mtime);
          }
        } catch (e) {
          return;
        }
      }
      _parseOption(rawOptions) {
        const defaultOptions = {
          maxSize: 0,
          numToKeep: Number.MAX_SAFE_INTEGER,
          encoding: "utf8",
          mode: parseInt("0600", 8),
          flags: "a",
          compress: false,
          keepFileExt: false,
          alwaysIncludePattern: false
        };
        const options = Object.assign({}, defaultOptions, rawOptions);
        if (!options.maxSize) {
          delete options.maxSize;
        } else if (options.maxSize <= 0) {
          throw new Error(`options.maxSize (${options.maxSize}) should be > 0`);
        }
        if (options.numBackups || options.numBackups === 0) {
          if (options.numBackups < 0) {
            throw new Error(`options.numBackups (${options.numBackups}) should be >= 0`);
          } else if (options.numBackups >= Number.MAX_SAFE_INTEGER) {
            throw new Error(`options.numBackups (${options.numBackups}) should be < Number.MAX_SAFE_INTEGER`);
          } else {
            options.numToKeep = options.numBackups + 1;
          }
        } else if (options.numToKeep <= 0) {
          throw new Error(`options.numToKeep (${options.numToKeep}) should be > 0`);
        }
        debug(
          `_parseOption: creating stream with option=${JSON.stringify(options)}`
        );
        return options;
      }
      _final(callback) {
        this.currentFileStream.end("", this.options.encoding, callback);
      }
      _write(chunk, encoding, callback) {
        this._shouldRoll().then(() => {
          debug(
            `_write: writing chunk. file=${this.currentFileStream.path} state=${JSON.stringify(this.state)} chunk=${chunk}`
          );
          this.currentFileStream.write(chunk, encoding, (e) => {
            this.state.currentSize += chunk.length;
            callback(e);
          });
        });
      }
      async _shouldRoll() {
        if (this._dateChanged() || this._tooBig()) {
          debug(
            `_shouldRoll: rolling because dateChanged? ${this._dateChanged()} or tooBig? ${this._tooBig()}`
          );
          await this._roll();
        }
      }
      _dateChanged() {
        return this.state.currentDate && this.state.currentDate !== format(this.options.pattern, newNow());
      }
      _tooBig() {
        return this.state.currentSize >= this.options.maxSize;
      }
      _roll() {
        debug(`_roll: closing the current stream`);
        return new Promise((resolve, reject) => {
          this.currentFileStream.end("", this.options.encoding, () => {
            this._moveOldFiles().then(resolve).catch(reject);
          });
        });
      }
      async _moveOldFiles() {
        const files = await this._getExistingFiles();
        const todaysFiles = this.state.currentDate ? files.filter((f) => f.date === this.state.currentDate) : files;
        for (let i = todaysFiles.length; i >= 0; i--) {
          debug(`_moveOldFiles: i = ${i}`);
          const sourceFilePath = this.fileFormatter({
            date: this.state.currentDate,
            index: i
          });
          const targetFilePath = this.fileFormatter({
            date: this.state.currentDate,
            index: i + 1
          });
          const moveAndCompressOptions = {
            compress: this.options.compress && i === 0,
            mode: this.options.mode
          };
          await moveAndMaybeCompressFile(
            sourceFilePath,
            targetFilePath,
            moveAndCompressOptions
          );
        }
        this.state.currentSize = 0;
        this.state.currentDate = this.state.currentDate ? format(this.options.pattern, newNow()) : null;
        debug(
          `_moveOldFiles: finished rolling files. state=${JSON.stringify(
            this.state
          )}`
        );
        this._renewWriteStream();
        await new Promise((resolve, reject) => {
          this.currentFileStream.write("", "utf8", () => {
            this._clean().then(resolve).catch(reject);
          });
        });
      }
      // Sorted from the oldest to the latest
      async _getExistingFiles() {
        const files = await fs2.readdir(this.fileObject.dir).catch(
          /* istanbul ignore next: will not happen on windows */
          () => []
        );
        debug(`_getExistingFiles: files=${files}`);
        const existingFileDetails = files.map((n) => this.fileNameParser(n)).filter((n) => n);
        const getKey = (n) => (n.timestamp ? n.timestamp : newNow().getTime()) - n.index;
        existingFileDetails.sort((a, b) => getKey(a) - getKey(b));
        return existingFileDetails;
      }
      _renewWriteStream() {
        const filePath = this.fileFormatter({
          date: this.state.currentDate,
          index: 0
        });
        const mkdir = (dir) => {
          try {
            return fs2.mkdirSync(dir, { recursive: true });
          } catch (e) {
            if (e.code === "ENOENT") {
              mkdir(path2.dirname(dir));
              return mkdir(dir);
            }
            if (e.code !== "EEXIST" && e.code !== "EROFS") {
              throw e;
            } else {
              try {
                if (fs2.statSync(dir).isDirectory()) {
                  return dir;
                }
                throw e;
              } catch (err) {
                throw e;
              }
            }
          }
        };
        mkdir(this.fileObject.dir);
        const ops = {
          flags: this.options.flags,
          encoding: this.options.encoding,
          mode: this.options.mode
        };
        const renameKey = function(obj, oldKey, newKey) {
          obj[newKey] = obj[oldKey];
          delete obj[oldKey];
          return obj;
        };
        fs2.appendFileSync(filePath, "", renameKey({ ...ops }, "flags", "flag"));
        this.currentFileStream = fs2.createWriteStream(filePath, ops);
        this.currentFileStream.on("error", (e) => {
          this.emit("error", e);
        });
      }
      async _clean() {
        const existingFileDetails = await this._getExistingFiles();
        debug(
          `_clean: numToKeep = ${this.options.numToKeep}, existingFiles = ${existingFileDetails.length}`
        );
        debug("_clean: existing files are: ", existingFileDetails);
        if (this._tooManyFiles(existingFileDetails.length)) {
          const fileNamesToRemove = existingFileDetails.slice(0, existingFileDetails.length - this.options.numToKeep).map((f) => path2.format({ dir: this.fileObject.dir, base: f.filename }));
          await deleteFiles(fileNamesToRemove);
        }
      }
      _tooManyFiles(numFiles) {
        return this.options.numToKeep > 0 && numFiles > this.options.numToKeep;
      }
    };
    module2.exports = RollingFileWriteStream;
  }
});

// node_modules/streamroller/lib/RollingFileStream.js
var require_RollingFileStream = __commonJS({
  "node_modules/streamroller/lib/RollingFileStream.js"(exports2, module2) {
    var RollingFileWriteStream = require_RollingFileWriteStream();
    var RollingFileStream = class extends RollingFileWriteStream {
      constructor(filename, size, backups, options) {
        if (!options) {
          options = {};
        }
        if (size) {
          options.maxSize = size;
        }
        if (!options.numBackups && options.numBackups !== 0) {
          if (!backups && backups !== 0) {
            backups = 1;
          }
          options.numBackups = backups;
        }
        super(filename, options);
        this.backups = options.numBackups;
        this.size = this.options.maxSize;
      }
      get theStream() {
        return this.currentFileStream;
      }
    };
    module2.exports = RollingFileStream;
  }
});

// node_modules/streamroller/lib/DateRollingFileStream.js
var require_DateRollingFileStream = __commonJS({
  "node_modules/streamroller/lib/DateRollingFileStream.js"(exports2, module2) {
    var RollingFileWriteStream = require_RollingFileWriteStream();
    var DateRollingFileStream = class extends RollingFileWriteStream {
      constructor(filename, pattern, options) {
        if (pattern && typeof pattern === "object") {
          options = pattern;
          pattern = null;
        }
        if (!options) {
          options = {};
        }
        if (!pattern) {
          pattern = "yyyy-MM-dd";
        }
        options.pattern = pattern;
        if (!options.numBackups && options.numBackups !== 0) {
          if (!options.daysToKeep && options.daysToKeep !== 0) {
            options.daysToKeep = 1;
          } else {
            process.emitWarning(
              "options.daysToKeep is deprecated due to the confusion it causes when used together with file size rolling. Please use options.numBackups instead.",
              "DeprecationWarning",
              "streamroller-DEP0001"
            );
          }
          options.numBackups = options.daysToKeep;
        } else {
          options.daysToKeep = options.numBackups;
        }
        super(filename, options);
        this.mode = this.options.mode;
      }
      get theStream() {
        return this.currentFileStream;
      }
    };
    module2.exports = DateRollingFileStream;
  }
});

// node_modules/streamroller/lib/index.js
var require_lib3 = __commonJS({
  "node_modules/streamroller/lib/index.js"(exports2, module2) {
    module2.exports = {
      RollingFileWriteStream: require_RollingFileWriteStream(),
      RollingFileStream: require_RollingFileStream(),
      DateRollingFileStream: require_DateRollingFileStream()
    };
  }
});

// node_modules/log4js/lib/appenders/file.js
var require_file2 = __commonJS({
  "node_modules/log4js/lib/appenders/file.js"(exports2, module2) {
    var debug = require_src()("log4js:file");
    var path2 = require("path");
    var streams = require_lib3();
    var os = require("os");
    var eol = os.EOL;
    var mainSighupListenerStarted = false;
    var sighupListeners = /* @__PURE__ */ new Set();
    function mainSighupHandler() {
      sighupListeners.forEach((app) => {
        app.sighupHandler();
      });
    }
    function fileAppender(file, layout, logSize, numBackups, options, timezoneOffset) {
      if (typeof file !== "string" || file.length === 0) {
        throw new Error(`Invalid filename: ${file}`);
      } else if (file.endsWith(path2.sep)) {
        throw new Error(`Filename is a directory: ${file}`);
      } else if (file.indexOf(`~${path2.sep}`) === 0) {
        file = file.replace("~", os.homedir());
      }
      file = path2.normalize(file);
      numBackups = !numBackups && numBackups !== 0 ? 5 : numBackups;
      debug(
        "Creating file appender (",
        file,
        ", ",
        logSize,
        ", ",
        numBackups,
        ", ",
        options,
        ", ",
        timezoneOffset,
        ")"
      );
      function openTheStream(filePath, fileSize, numFiles, opt) {
        const stream = new streams.RollingFileStream(
          filePath,
          fileSize,
          numFiles,
          opt
        );
        stream.on("error", (err) => {
          console.error(
            "log4js.fileAppender - Writing to file %s, error happened ",
            filePath,
            err
          );
        });
        stream.on("drain", () => {
          process.emit("log4js:pause", false);
        });
        return stream;
      }
      let writer = openTheStream(file, logSize, numBackups, options);
      const app = function(loggingEvent) {
        if (!writer.writable) {
          return;
        }
        if (options.removeColor === true) {
          const regex = /\x1b[[0-9;]*m/g;
          loggingEvent.data = loggingEvent.data.map((d) => {
            if (typeof d === "string") return d.replace(regex, "");
            return d;
          });
        }
        if (!writer.write(layout(loggingEvent, timezoneOffset) + eol, "utf8")) {
          process.emit("log4js:pause", true);
        }
      };
      app.reopen = function() {
        writer.end(() => {
          writer = openTheStream(file, logSize, numBackups, options);
        });
      };
      app.sighupHandler = function() {
        debug("SIGHUP handler called.");
        app.reopen();
      };
      app.shutdown = function(complete) {
        sighupListeners.delete(app);
        if (sighupListeners.size === 0 && mainSighupListenerStarted) {
          process.removeListener("SIGHUP", mainSighupHandler);
          mainSighupListenerStarted = false;
        }
        writer.end("", "utf-8", complete);
      };
      sighupListeners.add(app);
      if (!mainSighupListenerStarted) {
        process.on("SIGHUP", mainSighupHandler);
        mainSighupListenerStarted = true;
      }
      return app;
    }
    function configure(config, layouts) {
      let layout = layouts.basicLayout;
      if (config.layout) {
        layout = layouts.layout(config.layout.type, config.layout);
      }
      config.mode = config.mode || 384;
      return fileAppender(
        config.filename,
        layout,
        config.maxLogSize,
        config.backups,
        config,
        config.timezoneOffset
      );
    }
    module2.exports.configure = configure;
  }
});

// node_modules/log4js/lib/appenders/dateFile.js
var require_dateFile = __commonJS({
  "node_modules/log4js/lib/appenders/dateFile.js"(exports2, module2) {
    var streams = require_lib3();
    var os = require("os");
    var eol = os.EOL;
    function openTheStream(filename, pattern, options) {
      const stream = new streams.DateRollingFileStream(filename, pattern, options);
      stream.on("error", (err) => {
        console.error(
          "log4js.dateFileAppender - Writing to file %s, error happened ",
          filename,
          err
        );
      });
      stream.on("drain", () => {
        process.emit("log4js:pause", false);
      });
      return stream;
    }
    function appender(filename, pattern, layout, options, timezoneOffset) {
      options.maxSize = options.maxLogSize;
      const writer = openTheStream(filename, pattern, options);
      const app = function(logEvent) {
        if (!writer.writable) {
          return;
        }
        if (!writer.write(layout(logEvent, timezoneOffset) + eol, "utf8")) {
          process.emit("log4js:pause", true);
        }
      };
      app.shutdown = function(complete) {
        writer.end("", "utf-8", complete);
      };
      return app;
    }
    function configure(config, layouts) {
      let layout = layouts.basicLayout;
      if (config.layout) {
        layout = layouts.layout(config.layout.type, config.layout);
      }
      if (!config.alwaysIncludePattern) {
        config.alwaysIncludePattern = false;
      }
      config.mode = config.mode || 384;
      return appender(
        config.filename,
        config.pattern,
        layout,
        config,
        config.timezoneOffset
      );
    }
    module2.exports.configure = configure;
  }
});

// node_modules/log4js/lib/appenders/fileSync.js
var require_fileSync = __commonJS({
  "node_modules/log4js/lib/appenders/fileSync.js"(exports2, module2) {
    var debug = require_src()("log4js:fileSync");
    var path2 = require("path");
    var fs2 = require("fs");
    var os = require("os");
    var eol = os.EOL;
    function touchFile(file, options) {
      const mkdir = (dir) => {
        try {
          return fs2.mkdirSync(dir, { recursive: true });
        } catch (e) {
          if (e.code === "ENOENT") {
            mkdir(path2.dirname(dir));
            return mkdir(dir);
          }
          if (e.code !== "EEXIST" && e.code !== "EROFS") {
            throw e;
          } else {
            try {
              if (fs2.statSync(dir).isDirectory()) {
                return dir;
              }
              throw e;
            } catch (err) {
              throw e;
            }
          }
        }
      };
      mkdir(path2.dirname(file));
      fs2.appendFileSync(file, "", { mode: options.mode, flag: options.flags });
    }
    var RollingFileSync = class {
      constructor(filename, maxLogSize, backups, options) {
        debug("In RollingFileStream");
        if (maxLogSize < 0) {
          throw new Error(`maxLogSize (${maxLogSize}) should be > 0`);
        }
        this.filename = filename;
        this.size = maxLogSize;
        this.backups = backups;
        this.options = options;
        this.currentSize = 0;
        function currentFileSize(file) {
          let fileSize = 0;
          try {
            fileSize = fs2.statSync(file).size;
          } catch (e) {
            touchFile(file, options);
          }
          return fileSize;
        }
        this.currentSize = currentFileSize(this.filename);
      }
      shouldRoll() {
        debug(
          "should roll with current size %d, and max size %d",
          this.currentSize,
          this.size
        );
        return this.currentSize >= this.size;
      }
      roll(filename) {
        const that = this;
        const nameMatcher = new RegExp(`^${path2.basename(filename)}`);
        function justTheseFiles(item) {
          return nameMatcher.test(item);
        }
        function index(filename_) {
          return parseInt(filename_.slice(`${path2.basename(filename)}.`.length), 10) || 0;
        }
        function byIndex(a, b) {
          return index(a) - index(b);
        }
        function increaseFileIndex(fileToRename) {
          const idx = index(fileToRename);
          debug(`Index of ${fileToRename} is ${idx}`);
          if (that.backups === 0) {
            fs2.truncateSync(filename, 0);
          } else if (idx < that.backups) {
            try {
              fs2.unlinkSync(`${filename}.${idx + 1}`);
            } catch (e) {
            }
            debug(`Renaming ${fileToRename} -> ${filename}.${idx + 1}`);
            fs2.renameSync(
              path2.join(path2.dirname(filename), fileToRename),
              `${filename}.${idx + 1}`
            );
          }
        }
        function renameTheFiles() {
          debug("Renaming the old files");
          const files = fs2.readdirSync(path2.dirname(filename));
          files.filter(justTheseFiles).sort(byIndex).reverse().forEach(increaseFileIndex);
        }
        debug("Rolling, rolling, rolling");
        renameTheFiles();
      }
      // eslint-disable-next-line no-unused-vars
      write(chunk, encoding) {
        const that = this;
        function writeTheChunk() {
          debug("writing the chunk to the file");
          that.currentSize += chunk.length;
          fs2.appendFileSync(that.filename, chunk);
        }
        debug("in write");
        if (this.shouldRoll()) {
          this.currentSize = 0;
          this.roll(this.filename);
        }
        writeTheChunk();
      }
    };
    function fileAppender(file, layout, logSize, numBackups, options, timezoneOffset) {
      if (typeof file !== "string" || file.length === 0) {
        throw new Error(`Invalid filename: ${file}`);
      } else if (file.endsWith(path2.sep)) {
        throw new Error(`Filename is a directory: ${file}`);
      } else if (file.indexOf(`~${path2.sep}`) === 0) {
        file = file.replace("~", os.homedir());
      }
      file = path2.normalize(file);
      numBackups = !numBackups && numBackups !== 0 ? 5 : numBackups;
      debug(
        "Creating fileSync appender (",
        file,
        ", ",
        logSize,
        ", ",
        numBackups,
        ", ",
        options,
        ", ",
        timezoneOffset,
        ")"
      );
      function openTheStream(filePath, fileSize, numFiles) {
        let stream;
        if (fileSize) {
          stream = new RollingFileSync(filePath, fileSize, numFiles, options);
        } else {
          stream = ((f) => {
            touchFile(f, options);
            return {
              write(data) {
                fs2.appendFileSync(f, data);
              }
            };
          })(filePath);
        }
        return stream;
      }
      const logFile = openTheStream(file, logSize, numBackups);
      return (loggingEvent) => {
        logFile.write(layout(loggingEvent, timezoneOffset) + eol);
      };
    }
    function configure(config, layouts) {
      let layout = layouts.basicLayout;
      if (config.layout) {
        layout = layouts.layout(config.layout.type, config.layout);
      }
      const options = {
        flags: config.flags || "a",
        encoding: config.encoding || "utf8",
        mode: config.mode || 384
      };
      return fileAppender(
        config.filename,
        layout,
        config.maxLogSize,
        config.backups,
        options,
        config.timezoneOffset
      );
    }
    module2.exports.configure = configure;
  }
});

// node_modules/log4js/lib/appenders/tcp.js
var require_tcp = __commonJS({
  "node_modules/log4js/lib/appenders/tcp.js"(exports2, module2) {
    var debug = require_src()("log4js:tcp");
    var net = require("net");
    function appender(config, layout) {
      let canWrite = false;
      const buffer = [];
      let socket;
      let shutdownAttempts = 3;
      let endMsg = "__LOG4JS__";
      function write(loggingEvent) {
        debug("Writing log event to socket");
        canWrite = socket.write(`${layout(loggingEvent)}${endMsg}`, "utf8");
      }
      function emptyBuffer() {
        let evt;
        debug("emptying buffer");
        while (evt = buffer.shift()) {
          write(evt);
        }
      }
      function createSocket() {
        debug(
          `appender creating socket to ${config.host || "localhost"}:${config.port || 5e3}`
        );
        endMsg = `${config.endMsg || "__LOG4JS__"}`;
        socket = net.createConnection(
          config.port || 5e3,
          config.host || "localhost"
        );
        socket.on("connect", () => {
          debug("socket connected");
          emptyBuffer();
          canWrite = true;
        });
        socket.on("drain", () => {
          debug("drain event received, emptying buffer");
          canWrite = true;
          emptyBuffer();
        });
        socket.on("timeout", socket.end.bind(socket));
        socket.on("error", (e) => {
          debug("connection error", e);
          canWrite = false;
          emptyBuffer();
        });
        socket.on("close", createSocket);
      }
      createSocket();
      function log(loggingEvent) {
        if (canWrite) {
          write(loggingEvent);
        } else {
          debug("buffering log event because it cannot write at the moment");
          buffer.push(loggingEvent);
        }
      }
      log.shutdown = function(cb) {
        debug("shutdown called");
        if (buffer.length && shutdownAttempts) {
          debug("buffer has items, waiting 100ms to empty");
          shutdownAttempts -= 1;
          setTimeout(() => {
            log.shutdown(cb);
          }, 100);
        } else {
          socket.removeAllListeners("close");
          socket.end(cb);
        }
      };
      return log;
    }
    function configure(config, layouts) {
      debug(`configure with config = ${config}`);
      let layout = function(loggingEvent) {
        return loggingEvent.serialise();
      };
      if (config.layout) {
        layout = layouts.layout(config.layout.type, config.layout);
      }
      return appender(config, layout);
    }
    module2.exports.configure = configure;
  }
});

// node_modules/log4js/lib/appenders/index.js
var require_appenders = __commonJS({
  "node_modules/log4js/lib/appenders/index.js"(exports2, module2) {
    var path2 = require("path");
    var debug = require_src()("log4js:appenders");
    var configuration = require_configuration();
    var clustering = require_clustering();
    var levels = require_levels();
    var layouts = require_layouts();
    var adapters = require_adapters();
    var coreAppenders = /* @__PURE__ */ new Map();
    coreAppenders.set("console", require_console());
    coreAppenders.set("stdout", require_stdout());
    coreAppenders.set("stderr", require_stderr());
    coreAppenders.set("logLevelFilter", require_logLevelFilter());
    coreAppenders.set("categoryFilter", require_categoryFilter());
    coreAppenders.set("noLogFilter", require_noLogFilter());
    coreAppenders.set("file", require_file2());
    coreAppenders.set("dateFile", require_dateFile());
    coreAppenders.set("fileSync", require_fileSync());
    coreAppenders.set("tcp", require_tcp());
    var appenders = /* @__PURE__ */ new Map();
    var tryLoading = (modulePath, config) => {
      let resolvedPath;
      try {
        const modulePathCJS = `${modulePath}.cjs`;
        resolvedPath = require.resolve(modulePathCJS);
        debug("Loading module from ", modulePathCJS);
      } catch (e) {
        resolvedPath = modulePath;
        debug("Loading module from ", modulePath);
      }
      try {
        return require(resolvedPath);
      } catch (e) {
        configuration.throwExceptionIf(
          config,
          e.code !== "MODULE_NOT_FOUND",
          `appender "${modulePath}" could not be loaded (error was: ${e})`
        );
        return void 0;
      }
    };
    var loadAppenderModule = (type, config) => coreAppenders.get(type) || tryLoading(`./${type}`, config) || tryLoading(type, config) || require.main && require.main.filename && tryLoading(path2.join(path2.dirname(require.main.filename), type), config) || tryLoading(path2.join(process.cwd(), type), config);
    var appendersLoading = /* @__PURE__ */ new Set();
    var getAppender = (name, config) => {
      if (appenders.has(name)) return appenders.get(name);
      if (!config.appenders[name]) return false;
      if (appendersLoading.has(name))
        throw new Error(`Dependency loop detected for appender ${name}.`);
      appendersLoading.add(name);
      debug(`Creating appender ${name}`);
      const appender = createAppender(name, config);
      appendersLoading.delete(name);
      appenders.set(name, appender);
      return appender;
    };
    var createAppender = (name, config) => {
      const appenderConfig = config.appenders[name];
      const appenderModule = appenderConfig.type.configure ? appenderConfig.type : loadAppenderModule(appenderConfig.type, config);
      configuration.throwExceptionIf(
        config,
        configuration.not(appenderModule),
        `appender "${name}" is not valid (type "${appenderConfig.type}" could not be found)`
      );
      if (appenderModule.appender) {
        process.emitWarning(
          `Appender ${appenderConfig.type} exports an appender function.`,
          "DeprecationWarning",
          "log4js-node-DEP0001"
        );
        debug(
          "[log4js-node-DEP0001]",
          `DEPRECATION: Appender ${appenderConfig.type} exports an appender function.`
        );
      }
      if (appenderModule.shutdown) {
        process.emitWarning(
          `Appender ${appenderConfig.type} exports a shutdown function.`,
          "DeprecationWarning",
          "log4js-node-DEP0002"
        );
        debug(
          "[log4js-node-DEP0002]",
          `DEPRECATION: Appender ${appenderConfig.type} exports a shutdown function.`
        );
      }
      debug(`${name}: clustering.isMaster ? ${clustering.isMaster()}`);
      debug(
        // eslint-disable-next-line global-require
        `${name}: appenderModule is ${require("util").inspect(appenderModule)}`
      );
      return clustering.onlyOnMaster(
        () => {
          debug(
            `calling appenderModule.configure for ${name} / ${appenderConfig.type}`
          );
          return appenderModule.configure(
            adapters.modifyConfig(appenderConfig),
            layouts,
            (appender) => getAppender(appender, config),
            levels
          );
        },
        /* istanbul ignore next: fn never gets called by non-master yet needed to pass config validation */
        () => {
        }
      );
    };
    var setup = (config) => {
      appenders.clear();
      appendersLoading.clear();
      if (!config) {
        return;
      }
      const usedAppenders = [];
      Object.values(config.categories).forEach((category) => {
        usedAppenders.push(...category.appenders);
      });
      Object.keys(config.appenders).forEach((name) => {
        if (usedAppenders.includes(name) || config.appenders[name].type === "tcp-server" || config.appenders[name].type === "multiprocess") {
          getAppender(name, config);
        }
      });
    };
    var init = () => {
      setup();
    };
    init();
    configuration.addListener((config) => {
      configuration.throwExceptionIf(
        config,
        configuration.not(configuration.anObject(config.appenders)),
        'must have a property "appenders" of type object.'
      );
      const appenderNames = Object.keys(config.appenders);
      configuration.throwExceptionIf(
        config,
        configuration.not(appenderNames.length),
        "must define at least one appender."
      );
      appenderNames.forEach((name) => {
        configuration.throwExceptionIf(
          config,
          configuration.not(config.appenders[name].type),
          `appender "${name}" is not valid (must be an object with property "type")`
        );
      });
    });
    configuration.addListener(setup);
    module2.exports = appenders;
    module2.exports.init = init;
  }
});

// node_modules/log4js/lib/categories.js
var require_categories = __commonJS({
  "node_modules/log4js/lib/categories.js"(exports2, module2) {
    var debug = require_src()("log4js:categories");
    var configuration = require_configuration();
    var levels = require_levels();
    var appenders = require_appenders();
    var categories = /* @__PURE__ */ new Map();
    function inheritFromParent(config, category, categoryName) {
      if (category.inherit === false) return;
      const lastDotIndex = categoryName.lastIndexOf(".");
      if (lastDotIndex < 0) return;
      const parentCategoryName = categoryName.slice(0, lastDotIndex);
      let parentCategory = config.categories[parentCategoryName];
      if (!parentCategory) {
        parentCategory = { inherit: true, appenders: [] };
      }
      inheritFromParent(config, parentCategory, parentCategoryName);
      if (!config.categories[parentCategoryName] && parentCategory.appenders && parentCategory.appenders.length && parentCategory.level) {
        config.categories[parentCategoryName] = parentCategory;
      }
      category.appenders = category.appenders || [];
      category.level = category.level || parentCategory.level;
      parentCategory.appenders.forEach((ap) => {
        if (!category.appenders.includes(ap)) {
          category.appenders.push(ap);
        }
      });
      category.parent = parentCategory;
    }
    function addCategoryInheritance(config) {
      if (!config.categories) return;
      const categoryNames = Object.keys(config.categories);
      categoryNames.forEach((name) => {
        const category = config.categories[name];
        inheritFromParent(config, category, name);
      });
    }
    configuration.addPreProcessingListener(
      (config) => addCategoryInheritance(config)
    );
    configuration.addListener((config) => {
      configuration.throwExceptionIf(
        config,
        configuration.not(configuration.anObject(config.categories)),
        'must have a property "categories" of type object.'
      );
      const categoryNames = Object.keys(config.categories);
      configuration.throwExceptionIf(
        config,
        configuration.not(categoryNames.length),
        "must define at least one category."
      );
      categoryNames.forEach((name) => {
        const category = config.categories[name];
        configuration.throwExceptionIf(
          config,
          [
            configuration.not(category.appenders),
            configuration.not(category.level)
          ],
          `category "${name}" is not valid (must be an object with properties "appenders" and "level")`
        );
        configuration.throwExceptionIf(
          config,
          configuration.not(Array.isArray(category.appenders)),
          `category "${name}" is not valid (appenders must be an array of appender names)`
        );
        configuration.throwExceptionIf(
          config,
          configuration.not(category.appenders.length),
          `category "${name}" is not valid (appenders must contain at least one appender name)`
        );
        if (Object.prototype.hasOwnProperty.call(category, "enableCallStack")) {
          configuration.throwExceptionIf(
            config,
            typeof category.enableCallStack !== "boolean",
            `category "${name}" is not valid (enableCallStack must be boolean type)`
          );
        }
        category.appenders.forEach((appender) => {
          configuration.throwExceptionIf(
            config,
            configuration.not(appenders.get(appender)),
            `category "${name}" is not valid (appender "${appender}" is not defined)`
          );
        });
        configuration.throwExceptionIf(
          config,
          configuration.not(levels.getLevel(category.level)),
          `category "${name}" is not valid (level "${category.level}" not recognised; valid levels are ${levels.levels.join(", ")})`
        );
      });
      configuration.throwExceptionIf(
        config,
        configuration.not(config.categories.default),
        'must define a "default" category.'
      );
    });
    var setup = (config) => {
      categories.clear();
      if (!config) {
        return;
      }
      const categoryNames = Object.keys(config.categories);
      categoryNames.forEach((name) => {
        const category = config.categories[name];
        const categoryAppenders = [];
        category.appenders.forEach((appender) => {
          categoryAppenders.push(appenders.get(appender));
          debug(`Creating category ${name}`);
          categories.set(name, {
            appenders: categoryAppenders,
            level: levels.getLevel(category.level),
            enableCallStack: category.enableCallStack || false
          });
        });
      });
    };
    var init = () => {
      setup();
    };
    init();
    configuration.addListener(setup);
    var configForCategory = (category) => {
      debug(`configForCategory: searching for config for ${category}`);
      if (categories.has(category)) {
        debug(`configForCategory: ${category} exists in config, returning it`);
        return categories.get(category);
      }
      let sourceCategoryConfig;
      if (category.indexOf(".") > 0) {
        debug(`configForCategory: ${category} has hierarchy, cloning from parents`);
        sourceCategoryConfig = {
          ...configForCategory(category.slice(0, category.lastIndexOf(".")))
        };
      } else {
        if (!categories.has("default")) {
          setup({ categories: { default: { appenders: ["out"], level: "OFF" } } });
        }
        debug("configForCategory: cloning default category");
        sourceCategoryConfig = { ...categories.get("default") };
      }
      categories.set(category, sourceCategoryConfig);
      return sourceCategoryConfig;
    };
    var appendersForCategory = (category) => configForCategory(category).appenders;
    var getLevelForCategory = (category) => configForCategory(category).level;
    var setLevelForCategory = (category, level) => {
      configForCategory(category).level = level;
    };
    var getEnableCallStackForCategory = (category) => configForCategory(category).enableCallStack === true;
    var setEnableCallStackForCategory = (category, useCallStack) => {
      configForCategory(category).enableCallStack = useCallStack;
    };
    module2.exports = categories;
    module2.exports = Object.assign(module2.exports, {
      appendersForCategory,
      getLevelForCategory,
      setLevelForCategory,
      getEnableCallStackForCategory,
      setEnableCallStackForCategory,
      init
    });
  }
});

// node_modules/log4js/lib/logger.js
var require_logger = __commonJS({
  "node_modules/log4js/lib/logger.js"(exports2, module2) {
    var debug = require_src()("log4js:logger");
    var LoggingEvent = require_LoggingEvent();
    var levels = require_levels();
    var clustering = require_clustering();
    var categories = require_categories();
    var configuration = require_configuration();
    var stackReg = /^(?:\s*)at (?:(.+) \()?(?:([^(]+?):(\d+):(\d+))\)?$/;
    var baseCallStackSkip = 1;
    var defaultErrorCallStackSkip = 3;
    function defaultParseCallStack(data, skipIdx = defaultErrorCallStackSkip + baseCallStackSkip) {
      try {
        const stacklines = data.stack.split("\n").slice(skipIdx);
        if (!stacklines.length) {
          return null;
        }
        const lineMatch = stackReg.exec(stacklines[0]);
        if (lineMatch && lineMatch.length === 5) {
          let className = "";
          let functionName = "";
          let functionAlias = "";
          if (lineMatch[1] && lineMatch[1] !== "") {
            [functionName, functionAlias] = lineMatch[1].replace(/[[\]]/g, "").split(" as ");
            functionAlias = functionAlias || "";
            if (functionName.includes("."))
              [className, functionName] = functionName.split(".");
          }
          return {
            fileName: lineMatch[2],
            lineNumber: parseInt(lineMatch[3], 10),
            columnNumber: parseInt(lineMatch[4], 10),
            callStack: stacklines.join("\n"),
            className,
            functionName,
            functionAlias,
            callerName: lineMatch[1] || ""
          };
        } else {
          console.error("log4js.logger - defaultParseCallStack error");
        }
      } catch (err) {
        console.error("log4js.logger - defaultParseCallStack error", err);
      }
      return null;
    }
    var Logger = class {
      constructor(name) {
        if (!name) {
          throw new Error("No category provided.");
        }
        this.category = name;
        this.context = {};
        this.callStackSkipIndex = 0;
        this.parseCallStack = defaultParseCallStack;
        debug(`Logger created (${this.category}, ${this.level})`);
      }
      get level() {
        return levels.getLevel(
          categories.getLevelForCategory(this.category),
          levels.OFF
        );
      }
      set level(level) {
        categories.setLevelForCategory(
          this.category,
          levels.getLevel(level, this.level)
        );
      }
      get useCallStack() {
        return categories.getEnableCallStackForCategory(this.category);
      }
      set useCallStack(bool) {
        categories.setEnableCallStackForCategory(this.category, bool === true);
      }
      get callStackLinesToSkip() {
        return this.callStackSkipIndex;
      }
      set callStackLinesToSkip(number) {
        if (typeof number !== "number") {
          throw new TypeError("Must be a number");
        }
        if (number < 0) {
          throw new RangeError("Must be >= 0");
        }
        this.callStackSkipIndex = number;
      }
      log(level, ...args) {
        const logLevel = levels.getLevel(level);
        if (!logLevel) {
          if (configuration.validIdentifier(level) && args.length > 0) {
            this.log(
              levels.WARN,
              "log4js:logger.log: valid log-level not found as first parameter given:",
              level
            );
            this.log(levels.INFO, `[${level}]`, ...args);
          } else {
            this.log(levels.INFO, level, ...args);
          }
        } else if (this.isLevelEnabled(logLevel)) {
          this._log(logLevel, args);
        }
      }
      isLevelEnabled(otherLevel) {
        return this.level.isLessThanOrEqualTo(otherLevel);
      }
      _log(level, data) {
        debug(`sending log data (${level}) to appenders`);
        const error = data.find((item) => item instanceof Error);
        let callStack;
        if (this.useCallStack) {
          try {
            if (error) {
              callStack = this.parseCallStack(
                error,
                this.callStackSkipIndex + baseCallStackSkip
              );
            }
          } catch (_err) {
          }
          callStack = callStack || this.parseCallStack(
            new Error(),
            this.callStackSkipIndex + defaultErrorCallStackSkip + baseCallStackSkip
          );
        }
        const loggingEvent = new LoggingEvent(
          this.category,
          level,
          data,
          this.context,
          callStack,
          error
        );
        clustering.send(loggingEvent);
      }
      addContext(key, value) {
        this.context[key] = value;
      }
      removeContext(key) {
        delete this.context[key];
      }
      clearContext() {
        this.context = {};
      }
      setParseCallStackFunction(parseFunction) {
        if (typeof parseFunction === "function") {
          this.parseCallStack = parseFunction;
        } else if (typeof parseFunction === "undefined") {
          this.parseCallStack = defaultParseCallStack;
        } else {
          throw new TypeError("Invalid type passed to setParseCallStackFunction");
        }
      }
    };
    function addLevelMethods(target) {
      const level = levels.getLevel(target);
      const levelStrLower = level.toString().toLowerCase();
      const levelMethod = levelStrLower.replace(
        /_([a-z])/g,
        (g) => g[1].toUpperCase()
      );
      const isLevelMethod = levelMethod[0].toUpperCase() + levelMethod.slice(1);
      Logger.prototype[`is${isLevelMethod}Enabled`] = function() {
        return this.isLevelEnabled(level);
      };
      Logger.prototype[levelMethod] = function(...args) {
        this.log(level, ...args);
      };
    }
    levels.levels.forEach(addLevelMethods);
    configuration.addListener(() => {
      levels.levels.forEach(addLevelMethods);
    });
    module2.exports = Logger;
  }
});

// node_modules/log4js/lib/connect-logger.js
var require_connect_logger = __commonJS({
  "node_modules/log4js/lib/connect-logger.js"(exports2, module2) {
    var levels = require_levels();
    var DEFAULT_FORMAT = ':remote-addr - - ":method :url HTTP/:http-version" :status :content-length ":referrer" ":user-agent"';
    function getUrl(req) {
      return req.originalUrl || req.url;
    }
    function assembleTokens(req, res, customTokens) {
      const arrayUniqueTokens = (array) => {
        const a = array.concat();
        for (let i = 0; i < a.length; ++i) {
          for (let j = i + 1; j < a.length; ++j) {
            if (a[i].token == a[j].token) {
              a.splice(j--, 1);
            }
          }
        }
        return a;
      };
      const defaultTokens = [];
      defaultTokens.push({ token: ":url", replacement: getUrl(req) });
      defaultTokens.push({ token: ":protocol", replacement: req.protocol });
      defaultTokens.push({ token: ":hostname", replacement: req.hostname });
      defaultTokens.push({ token: ":method", replacement: req.method });
      defaultTokens.push({
        token: ":status",
        replacement: res.__statusCode || res.statusCode
      });
      defaultTokens.push({
        token: ":response-time",
        replacement: res.responseTime
      });
      defaultTokens.push({ token: ":date", replacement: (/* @__PURE__ */ new Date()).toUTCString() });
      defaultTokens.push({
        token: ":referrer",
        replacement: req.headers.referer || req.headers.referrer || ""
      });
      defaultTokens.push({
        token: ":http-version",
        replacement: `${req.httpVersionMajor}.${req.httpVersionMinor}`
      });
      defaultTokens.push({
        token: ":remote-addr",
        replacement: req.headers["x-forwarded-for"] || req.ip || req._remoteAddress || req.socket && (req.socket.remoteAddress || req.socket.socket && req.socket.socket.remoteAddress)
      });
      defaultTokens.push({
        token: ":user-agent",
        replacement: req.headers["user-agent"]
      });
      defaultTokens.push({
        token: ":content-length",
        replacement: res.getHeader("content-length") || res.__headers && res.__headers["Content-Length"] || "-"
      });
      defaultTokens.push({
        token: /:req\[([^\]]+)]/g,
        replacement(_, field) {
          return req.headers[field.toLowerCase()];
        }
      });
      defaultTokens.push({
        token: /:res\[([^\]]+)]/g,
        replacement(_, field) {
          return res.getHeader(field.toLowerCase()) || res.__headers && res.__headers[field];
        }
      });
      return arrayUniqueTokens(customTokens.concat(defaultTokens));
    }
    function format(str, tokens) {
      for (let i = 0; i < tokens.length; i++) {
        str = str.replace(tokens[i].token, tokens[i].replacement);
      }
      return str;
    }
    function createNoLogCondition(nolog) {
      let regexp = null;
      if (nolog instanceof RegExp) {
        regexp = nolog;
      }
      if (typeof nolog === "string") {
        regexp = new RegExp(nolog);
      }
      if (Array.isArray(nolog)) {
        const regexpsAsStrings = nolog.map(
          (reg) => reg.source ? reg.source : reg
        );
        regexp = new RegExp(regexpsAsStrings.join("|"));
      }
      return regexp;
    }
    function matchRules(statusCode, currentLevel, ruleSet) {
      let level = currentLevel;
      if (ruleSet) {
        const matchedRule = ruleSet.find((rule) => {
          let ruleMatched = false;
          if (rule.from && rule.to) {
            ruleMatched = statusCode >= rule.from && statusCode <= rule.to;
          } else {
            ruleMatched = rule.codes.indexOf(statusCode) !== -1;
          }
          return ruleMatched;
        });
        if (matchedRule) {
          level = levels.getLevel(matchedRule.level, level);
        }
      }
      return level;
    }
    module2.exports = function getLogger(logger4js, options) {
      if (typeof options === "string" || typeof options === "function") {
        options = { format: options };
      } else {
        options = options || {};
      }
      const thisLogger = logger4js;
      let level = levels.getLevel(options.level, levels.INFO);
      const fmt = options.format || DEFAULT_FORMAT;
      return (req, res, next) => {
        if (typeof req._logging !== "undefined") return next();
        if (typeof options.nolog !== "function") {
          const nolog = createNoLogCondition(options.nolog);
          if (nolog && nolog.test(req.originalUrl)) return next();
        }
        if (thisLogger.isLevelEnabled(level) || options.level === "auto") {
          const start = /* @__PURE__ */ new Date();
          const { writeHead } = res;
          req._logging = true;
          res.writeHead = (code, headers) => {
            res.writeHead = writeHead;
            res.writeHead(code, headers);
            res.__statusCode = code;
            res.__headers = headers || {};
          };
          let finished = false;
          const handler = () => {
            if (finished) {
              return;
            }
            finished = true;
            if (typeof options.nolog === "function") {
              if (options.nolog(req, res) === true) {
                req._logging = false;
                return;
              }
            }
            res.responseTime = /* @__PURE__ */ new Date() - start;
            if (res.statusCode && options.level === "auto") {
              level = levels.INFO;
              if (res.statusCode >= 300) level = levels.WARN;
              if (res.statusCode >= 400) level = levels.ERROR;
            }
            level = matchRules(res.statusCode, level, options.statusRules);
            const combinedTokens = assembleTokens(req, res, options.tokens || []);
            if (options.context) thisLogger.addContext("res", res);
            if (typeof fmt === "function") {
              const line = fmt(req, res, (str) => format(str, combinedTokens));
              if (line) thisLogger.log(level, line);
            } else {
              thisLogger.log(level, format(fmt, combinedTokens));
            }
            if (options.context) thisLogger.removeContext("res");
          };
          res.on("end", handler);
          res.on("finish", handler);
          res.on("error", handler);
          res.on("close", handler);
        }
        return next();
      };
    };
  }
});

// node_modules/log4js/lib/appenders/recording.js
var require_recording = __commonJS({
  "node_modules/log4js/lib/appenders/recording.js"(exports2, module2) {
    var debug = require_src()("log4js:recording");
    var recordedEvents = [];
    function configure() {
      return function(logEvent) {
        debug(
          `received logEvent, number of events now ${recordedEvents.length + 1}`
        );
        debug("log event was ", logEvent);
        recordedEvents.push(logEvent);
      };
    }
    function replay() {
      return recordedEvents.slice();
    }
    function reset() {
      recordedEvents.length = 0;
    }
    module2.exports = {
      configure,
      replay,
      playback: replay,
      reset,
      erase: reset
    };
  }
});

// node_modules/log4js/lib/log4js.js
var require_log4js = __commonJS({
  "node_modules/log4js/lib/log4js.js"(exports2, module2) {
    var debug = require_src()("log4js:main");
    var fs2 = require("fs");
    var deepClone = require_rfdc()({ proto: true });
    var configuration = require_configuration();
    var layouts = require_layouts();
    var levels = require_levels();
    var appenders = require_appenders();
    var categories = require_categories();
    var Logger = require_logger();
    var clustering = require_clustering();
    var connectLogger = require_connect_logger();
    var recordingModule = require_recording();
    var enabled = false;
    function sendLogEventToAppender(logEvent) {
      if (!enabled) return;
      debug("Received log event ", logEvent);
      const categoryAppenders = categories.appendersForCategory(
        logEvent.categoryName
      );
      categoryAppenders.forEach((appender) => {
        appender(logEvent);
      });
    }
    function loadConfigurationFile(filename) {
      debug(`Loading configuration from ${filename}`);
      try {
        return JSON.parse(fs2.readFileSync(filename, "utf8"));
      } catch (e) {
        throw new Error(
          `Problem reading config from file "${filename}". Error was ${e.message}`,
          e
        );
      }
    }
    function configure(configurationFileOrObject) {
      if (enabled) {
        shutdown2();
      }
      let configObject = configurationFileOrObject;
      if (typeof configObject === "string") {
        configObject = loadConfigurationFile(configurationFileOrObject);
      }
      debug(`Configuration is ${configObject}`);
      configuration.configure(deepClone(configObject));
      clustering.onMessage(sendLogEventToAppender);
      enabled = true;
      return log4js;
    }
    function isConfigured() {
      return enabled;
    }
    function recording() {
      return recordingModule;
    }
    function shutdown2(callback = () => {
    }) {
      if (typeof callback !== "function") {
        throw new TypeError("Invalid callback passed to shutdown");
      }
      debug("Shutdown called. Disabling all log writing.");
      enabled = false;
      const appendersToCheck = Array.from(appenders.values());
      appenders.init();
      categories.init();
      const shutdownFunctions = appendersToCheck.reduce(
        (accum, next) => next.shutdown ? accum + 1 : accum,
        0
      );
      if (shutdownFunctions === 0) {
        debug("No appenders with shutdown functions found.");
        callback();
      }
      let completed = 0;
      let error;
      debug(`Found ${shutdownFunctions} appenders with shutdown functions.`);
      function complete(err) {
        error = error || err;
        completed += 1;
        debug(`Appender shutdowns complete: ${completed} / ${shutdownFunctions}`);
        if (completed >= shutdownFunctions) {
          debug("All shutdown functions completed.");
          callback(error);
        }
      }
      appendersToCheck.filter((a) => a.shutdown).forEach((a) => a.shutdown(complete));
    }
    function getLogger(category) {
      if (!enabled) {
        configure(
          process.env.LOG4JS_CONFIG || {
            appenders: { out: { type: "stdout" } },
            categories: { default: { appenders: ["out"], level: "OFF" } }
          }
        );
      }
      return new Logger(category || "default");
    }
    var log4js = {
      getLogger,
      configure,
      isConfigured,
      shutdown: shutdown2,
      connectLogger,
      levels,
      addLayout: layouts.addLayout,
      recording
    };
    module2.exports = log4js;
  }
});

// node_modules/esdk-obs-nodejs/lib/log.js
var require_log = __commonJS({
  "node_modules/esdk-obs-nodejs/lib/log.js"(exports2, module2) {
    var fs2 = require("fs");
    var path2 = require("path");
    var log4js = require_log4js();
    function ensureDir(dir) {
      fs2.mkdirSync(dir, { recursive: true });
    }
    function LogUtil() {
      this.loggerInf = null;
      this.loggerRun = null;
      this.consoleLog = null;
    }
    LogUtil.prototype.initLog = function(filename, maxLogSize, backups, level, logToConsole, name, logger) {
      if (logger) {
        this.loggerInf = logger;
        return;
      }
      if (!filename) {
        return;
      }
      let dir = path2.dirname(filename);
      ensureDir(dir);
      let ext = path2.extname(filename);
      let file = path2.basename(filename, ext);
      if (!ext) {
        ext = ".log";
      }
      level = level === void 0 ? "info" : String(level);
      maxLogSize = maxLogSize === void 0 ? 102400 : parseInt(maxLogSize, 10);
      backups = backups === void 0 ? 10 : parseInt(backups, 10);
      let fileInterface = path2.join(dir, file + ext);
      let layoutFormat = "%d{yyyy/MM/dd HH:mm:ss SSS}|%c|%-5p|%m";
      let cateInterface = "sdk-file";
      let cateConsole = "sdk-console";
      if (name) {
        cateInterface += ":" + String(name);
        cateConsole += ":" + String(name);
      }
      let appenders = {};
      appenders[cateConsole] = {
        type: "console"
      };
      appenders[cateInterface] = {
        type: "file",
        filename: fileInterface,
        maxLogSize,
        backups,
        layout: {
          type: "pattern",
          pattern: layoutFormat
        }
      };
      let categories = {
        default: { appenders: [cateConsole], level: "off" }
      };
      categories[cateInterface] = { appenders: [cateInterface], level: level.toLowerCase() };
      categories[cateConsole] = { appenders: [cateConsole], level: level.toLowerCase() };
      log4js.configure({
        categories,
        appenders,
        replaceConsole: true
      });
      this.loggerInf = log4js.getLogger(cateInterface);
      if (logToConsole) {
        this.consoleLog = log4js.getLogger(cateConsole);
      }
    };
    LogUtil.prototype._doLog = function(level, form) {
      if (level.toLowerCase() === "debug") {
        if (this.loggerInf) {
          this.loggerInf.debug(form);
        }
        if (this.consoleLog) {
          this.consoleLog.debug(form);
        }
      } else if (level.toLowerCase() === "info") {
        if (this.loggerInf) {
          this.loggerInf.info(form);
        }
        if (this.consoleLog) {
          this.consoleLog.info(form);
        }
      } else if (level.toLowerCase() === "warn") {
        if (this.loggerInf) {
          this.loggerInf.warn(form);
        }
        if (this.consoleLog) {
          this.consoleLog.warn(form);
        }
      } else if (level.toLowerCase() === "error") {
        if (this.loggerInf) {
          this.loggerInf.error(form);
        }
        if (this.consoleLog) {
          this.consoleLog.error(form);
        }
      }
    };
    LogUtil.prototype.isLevelEnabled = function(level) {
      return this.loggerInf && this.loggerInf.isLevelEnabled(level) || this.consoleLog && this.consoleLog.isLevelEnabled(level);
    };
    LogUtil.prototype.runLog = function(level, methodName, msg) {
      if (!this.loggerInf && !this.consoleLog) {
        return;
      }
      let form = methodName + "|" + msg;
      this._doLog(level, form);
    };
    module2.exports = LogUtil;
  }
});

// node_modules/esdk-obs-nodejs/lib/obs.js
var require_obs = __commonJS({
  "node_modules/esdk-obs-nodejs/lib/obs.js"(exports2, module2) {
    var util = require("util");
    var Utils = require_utils();
    var LogUtil = require_log();
    var enums = require_enums();
    var {
      MAX_UPLOAD_PART_COUNT,
      MIN_UPLOAD_PART_SIZE,
      MAX_UPLOAD_PART_SIZE,
      DEFAULT_UPLOAD_PART_SIZE,
      MIN_DOWNLOAD_PART_SIZE,
      MAX_DOWNLOAD_PART_SIZE,
      DEFAULT_DOWNLOAD_PART_SIZE
    } = enums;
    function ObsClient2(param) {
      this.factory(param);
    }
    function capitalize(key) {
      return key.slice(0, 1).toUpperCase() + key.slice(1);
    }
    var methods = [
      "headBucket",
      "getBucketMetadata",
      "deleteBucket",
      "setBucketQuota",
      "getBucketQuota",
      "getBucketStorageInfo",
      "setBucketPolicy",
      "getBucketPolicy",
      "deleteBucketPolicy",
      "setBucketVersioningConfiguration",
      "getBucketVersioningConfiguration",
      "getBucketLocation",
      "listVersions",
      "listObjects",
      "setBucketLifecycleConfiguration",
      "getBucketLifecycleConfiguration",
      "deleteBucketLifecycleConfiguration",
      "setBucketAcl",
      "getBucketAcl",
      "setBucketLoggingConfiguration",
      "getBucketLoggingConfiguration",
      "setBucketWebsiteConfiguration",
      "getBucketWebsiteConfiguration",
      "deleteBucketWebsiteConfiguration",
      "setBucketNotification",
      "getBucketNotification",
      "setBucketTagging",
      "deleteBucketTagging",
      "getBucketTagging",
      "setObjectTagging",
      "deleteObjectTagging",
      "getObjectTagging",
      "setBucketReplication",
      "deleteBucketReplication",
      "getBucketReplication",
      "getObject",
      "setObjectMetadata",
      "getObjectMetadata",
      "setObjectAcl",
      "getObjectAcl",
      "deleteObject",
      "deleteObjects",
      "listMultipartUploads",
      "listParts",
      "abortMultipartUpload",
      "completeMultipartUpload",
      "setBucketCors",
      "getBucketCors",
      "deleteBucketCors",
      "optionsBucket",
      "optionsObject",
      "setBucketStoragePolicy",
      "getBucketStoragePolicy",
      "getBucketEncryption",
      "setBucketEncryption",
      "deleteBucketEncryption",
      "getBucketDirectColdAccess",
      "setBucketDirectColdAccess",
      "deleteBucketDirectColdAccess",
      "renameObject",
      "getBucketRequesterPayment",
      "setBucketRequesterPayment",
      "putBucketPublicAccessBlock",
      "getBucketPublicAccessBlock",
      "deleteBucketPublicAccessBlock",
      "getBucketPolicyPublicStatus",
      "getBucketPublicStatus",
      "setBucketCustomDomain",
      "getBucketCustomDomain",
      "deleteBucketCustomDomain",
      "setBucketInventory",
      "getBucketInventory",
      "listBucketInventory",
      "deleteBucketInventory",
      "setObjectLockConfiguration",
      "getObjectLockConfiguration",
      "setObjectRetention",
      "setBucketMirrorBackToSource",
      "getBucketMirrorBackToSource",
      "deleteBucketMirrorBackToSource",
      "setBucketCompressPolicy",
      "getBucketCompressPolicy",
      "deleteBucketCompressPolicy",
      "truncateObject"
    ];
    function createAction(method) {
      return function(param, callback) {
        this.exec(capitalize(method), param, callback);
      };
    }
    for (let i = 0; i < methods.length; i++) {
      let method = methods[i];
      ObsClient2.prototype[method] = createAction(method);
    }
    ObsClient2.prototype.createBucket = function(param, callback) {
      if (this.util && this.util.isCname) {
        return callback("createBucket is not allowed in customdomain mode", null);
      }
      this.exec("CreateBucket", param, callback);
    };
    ObsClient2.prototype.listBuckets = function(param, callback) {
      if (this.util && this.util.isCname) {
        return callback("listBuckets is not allowed in customdomain mode", null);
      }
      this.exec("ListBuckets", param, callback);
    };
    ObsClient2.prototype.putObject = function(param, callback) {
      if ("Body" in param && "SourceFile" in param) {
        let err = "the input body and sourcefile exist at same time,please specify one of either a string or file to be send!";
        if (this.log.isLevelEnabled("error")) {
          this.log.runLog("error", "PutObject", err);
        }
        return callback(new Error(err), null);
      }
      if (!("ContentType" in param)) {
        if ("Key" in param) {
          param.ContentType = this.util.mimeTypes[param.Key.substring(param.Key.lastIndexOf(".") + 1)];
        }
        if (!param.ContentType && "SourceFile" in param) {
          param.ContentType = this.util.mimeTypes[param.SourceFile.substring(param.SourceFile.lastIndexOf(".") + 1)];
        }
      }
      this.exec("PutObject", param, callback);
    };
    ObsClient2.prototype.modifyObject = function(param, callback) {
      if ("Body" in param && "SourceFile" in param) {
        let err = "the input body and sourcefile exist at same time,please specify one of either a string or file to be send!";
        if (this.log.isLevelEnabled("error")) {
          this.log.runLog("error", "ModifyObject", err);
        }
        return callback(new Error(err), null);
      }
      if (!("ContentType" in param)) {
        if ("Key" in param) {
          param.ContentType = this.util.mimeTypes[param.Key.substring(param.Key.lastIndexOf(".") + 1)];
        }
        if (!param.ContentType && "SourceFile" in param) {
          param.ContentType = this.util.mimeTypes[param.SourceFile.substring(param.SourceFile.lastIndexOf(".") + 1)];
        }
      }
      this.exec("ModifyObject", param, callback);
    };
    ObsClient2.prototype.appendObject = function(param, callback) {
      if ("Body" in param && "SourceFile" in param) {
        let err = "the input body and sourcefile exist at same time,please specify one of either a string or file to be send!";
        if (this.log.isLevelEnabled("error")) {
          this.log.runLog("error", "PutObject", err);
        }
        return callback(new Error(err), null);
      }
      if (!("ContentType" in param)) {
        if ("Key" in param) {
          param.ContentType = this.util.mimeTypes[param.Key.substring(param.Key.lastIndexOf(".") + 1)];
        }
        if (!param.ContentType && "SourceFile" in param) {
          param.ContentType = this.util.mimeTypes[param.SourceFile.substring(param.SourceFile.lastIndexOf(".") + 1)];
        }
      }
      this.exec("AppendObject", param, callback);
    };
    ObsClient2.prototype.copyObject = function(param, callback) {
      let key = "CopySource";
      if (key in param) {
        let val = param[key];
        let index = val.lastIndexOf("?versionId=");
        if (index > 0) {
          param[key] = this.util.encodeURIWithSafe(val.slice(0, index)) + val.slice(index);
        } else {
          param[key] = this.util.encodeURIWithSafe(val);
        }
      }
      this.exec("CopyObject", param, callback);
    };
    ObsClient2.prototype.copyPart = function(param, callback) {
      let key = "CopySource";
      if (key in param) {
        let val = param[key];
        let index = val.lastIndexOf("?versionId=");
        if (index > 0) {
          param[key] = this.util.encodeURIWithSafe(val.slice(0, index)) + val.slice(index);
        } else {
          param[key] = this.util.encodeURIWithSafe(val);
        }
      }
      this.exec("CopyPart", param, callback);
    };
    ObsClient2.prototype.restoreObject = function(param, callback) {
      this.exec("RestoreObject", param, function(err, result) {
        if (!err && result.InterfaceResult && result.CommonMsg.Status < 300) {
          result.InterfaceResult.RestoreStatus = result.CommonMsg.Status === 200 ? "AVAILABLE" : "INPROGRESS";
        }
        callback(err, result);
      });
    };
    ObsClient2.prototype.initiateMultipartUpload = function(param, callback) {
      if (!("ContentType" in param) && "Key" in param) {
        param.ContentType = this.util.mimeTypes[param.Key.substring(param.Key.lastIndexOf(".") + 1)];
      }
      this.exec("InitiateMultipartUpload", param, callback);
    };
    ObsClient2.prototype.uploadPart = function(param, callback) {
      if ("Body" in param && "SourceFile" in param) {
        let err = "the input body and sourcefile exist at same time,please specify one of either a string or file to be send!";
        if (this.log.isLevelEnabled("error")) {
          this.log.runLog("error", "UploadPart", err);
        }
        return callback(new Error(err), null);
      }
      this.exec("UploadPart", param, callback);
    };
    ObsClient2.prototype.uploadFile = function(param, callback) {
      param = param || {};
      let _log = this.log;
      let obsClient = this;
      let funcName = "uploadFile";
      let start = (/* @__PURE__ */ new Date()).getTime();
      let progressCallback = param.ProgressCallback || function() {
      };
      let resumeCallback = param.ResumeCallback || function() {
      };
      callback = callback || function() {
      };
      let _callback = function(code, message, result) {
        if (_log.isLevelEnabled("info")) {
          _log.runLog("info", funcName, "ObsClient cost " + ((/* @__PURE__ */ new Date()).getTime() - start) + " ms");
        }
        if (typeof code === "string") {
          if (message) {
            code += ":" + String(message);
          }
          callback(code, result);
          return;
        }
        callback(code ? code.CommonMsg.Code + ":" + code.CommonMsg.Message : null, result);
      };
      if (_log.isLevelEnabled("info")) {
        _log.runLog("info", funcName, "enter " + funcName + "...");
      }
      let bucket = param.Bucket;
      if (!bucket) {
        _callback("InvalidArgument", "Bucket is a required element!");
        return;
      }
      bucket = String(bucket);
      let key = param.Key;
      if (!key) {
        _callback("InvalidArgument", "Key is a required element!");
        return;
      }
      key = String(key);
      let uploadFile = param.UploadFile;
      if (!uploadFile) {
        _callback("InvalidArgument", "UploadFile is a required element!");
        return;
      }
      let fs2 = require("fs");
      uploadFile = String(uploadFile);
      if (!fs2.existsSync(uploadFile)) {
        _callback("InvalidArgument", "UploadFile does not exist!");
        return;
      }
      let fstat = fs2.statSync(uploadFile);
      if (!fstat.isFile()) {
        _callback("InvalidArgument", "UploadFile is not a file!");
        return;
      }
      let fileSize = fstat.size;
      let enableCheckpoint = param.EnableCheckpoint;
      let checkpointFile = null;
      let enableCheckSum = false;
      let taskNum = parseInt(param.TaskNum, 10) || 20;
      let ensureAgentMaxSockets = function(taskNum2) {
        if (obsClient.util.httpAgent && obsClient.util.httpAgent.maxSockets !== void 0 && obsClient.util.httpAgent.maxSockets < taskNum2) {
          obsClient.util.httpAgent.maxSockets = taskNum2;
        }
        if (obsClient.util.httpsAgent && obsClient.util.httpsAgent.maxSockets !== void 0 && obsClient.util.httpsAgent.maxSockets < taskNum2) {
          obsClient.util.httpsAgent.maxSockets = taskNum2;
        }
      };
      ensureAgentMaxSockets(taskNum);
      if (enableCheckpoint) {
        checkpointFile = param.CheckpointFile;
        checkpointFile = checkpointFile && checkpointFile !== "" ? String(checkpointFile) : uploadFile + ".upload_record";
        let pathLib = require("path");
        let fileDir = pathLib.dirname(checkpointFile);
        if (!fs2.existsSync(fileDir)) {
          let mkdirsSync = function(dirname) {
            if (fs2.existsSync(dirname)) {
              return true;
            } else {
              if (mkdirsSync(pathLib.dirname(dirname))) {
                fs2.mkdirSync(dirname);
                return true;
              }
            }
          };
          mkdirsSync(fileDir);
        }
        enableCheckSum = param.EnableCheckSum;
      }
      if (_log.isLevelEnabled("debug")) {
        _log.runLog("debug", funcName, "Begin to uploadFile to OBS from file:" + uploadFile);
      }
      let events = require("events");
      let eventEmitter = new events.EventEmitter();
      let calculateUploadCheckpointMD5 = function(uploadCheckpoint2) {
        let data = [];
        data.push(uploadCheckpoint2.bucketName);
        data.push(uploadCheckpoint2.objectKey);
        data.push(uploadCheckpoint2.uploadFile);
        data.push(String(uploadCheckpoint2.partSize));
        data.push(String(uploadCheckpoint2.partCount));
        if (uploadCheckpoint2.contentType) {
          data.push(uploadCheckpoint2.contentType);
        }
        if (uploadCheckpoint2.acl) {
          data.push(uploadCheckpoint2.acl);
        }
        if (uploadCheckpoint2.websiteRedirectLocation) {
          data.push(uploadCheckpoint2.websiteRedirectLocation);
        }
        if (uploadCheckpoint2.sseKms) {
          data.push(uploadCheckpoint2.sseKms);
        }
        if (uploadCheckpoint2.sseKmsKey) {
          data.push(uploadCheckpoint2.sseKmsKey);
        }
        if (uploadCheckpoint2.sseC) {
          data.push(uploadCheckpoint2.sseC);
        }
        if (uploadCheckpoint2.sseCKey) {
          data.push(uploadCheckpoint2.sseCKey);
        }
        if (uploadCheckpoint2.metadata) {
          data.push(JSON.stringify(uploadCheckpoint2.metadata));
        }
        if (uploadCheckpoint2.uploadId) {
          data.push(uploadCheckpoint2.uploadId);
        }
        if (uploadCheckpoint2.partsMeta && uploadCheckpoint2.partsMeta instanceof Object) {
          for (let key2 in uploadCheckpoint2.partsMeta) {
            if ({}.hasOwnProperty.call(uploadCheckpoint2.partsMeta, key2)) {
              data.push(String(key2));
              let partMeta = uploadCheckpoint2.partsMeta[key2];
              if (partMeta) {
                data.push(String(partMeta.offset));
                data.push(String(partMeta.partSize));
                data.push(String(partMeta.isCompleted));
                data.push(String(partMeta.etag));
              }
            }
          }
        }
        return obsClient.util.bufMD5(Buffer.from(data.join(""), "utf8"));
      };
      let writeCheckpointFileSync = function(checkpointFile2, uploadCheckpoint2) {
        try {
          fs2.writeFileSync(checkpointFile2, JSON.stringify(uploadCheckpoint2));
          return true;
        } catch (e) {
          _callback("WriteCheckpointFileError", e);
          if (_log.isLevelEnabled("debug")) {
            _log.runLog("debug", funcName, "Write checkpoint file failed and abort upload, uploadId " + uploadCheckpoint2.uploadId);
          }
          if (uploadCheckpoint2.uploadId) {
            obsClient.abortMultipartUpload({
              Bucket: uploadCheckpoint2.bucketName,
              Key: uploadCheckpoint2.objectKey,
              UploadId: uploadCheckpoint2.uploadId
            }, function(e2, r) {
              if (!e2 && (r.CommonMsg.Status < 300 || r.CommonMsg.Status === 404)) {
                fs2.unlink(checkpointFile2, function() {
                });
              }
            });
          } else {
            fs2.unlink(checkpointFile2, function() {
            });
          }
          return false;
        }
      };
      let abortRequest = function(uploadCheckpoint2, checkpointFile2, code, message) {
        if (uploadCheckpoint2 && uploadCheckpoint2.uploadId) {
          obsClient.abortMultipartUpload({
            Bucket: uploadCheckpoint2.bucketName,
            Key: uploadCheckpoint2.objectKey,
            UploadId: uploadCheckpoint2.uploadId
          }, function(e, r) {
            if (!e && (r.CommonMsg.Status < 300 || r.CommonMsg.Status === 404)) {
              if (checkpointFile2) {
                fs2.unlink(checkpointFile2, function() {
                });
              }
            }
            _callback(code, message);
          });
        } else {
          if (checkpointFile2) {
            fs2.unlink(checkpointFile2, function() {
            });
          }
          _callback(code, message);
        }
      };
      let transResultToError = function(result) {
        let ret = [];
        if (result && result.CommonMsg) {
          ret.push("Status:" + result.CommonMsg.Status);
          ret.push("Code:" + result.CommonMsg.Code);
          ret.push("Message:" + result.CommonMsg.Message);
        }
        return ret.join(",");
      };
      eventEmitter.on("start to uploadFile", function(uploadCheckpoint2) {
        if (!uploadCheckpoint2) {
          uploadCheckpoint2 = {};
        }
        if (!uploadCheckpoint2.partsMeta) {
          uploadCheckpoint2.partsMeta = {};
        }
        let startToUploadFile = function(uploadId2) {
          let finishedCount = 0;
          let hasError = false;
          let isAbort = false;
          let finishedBytes = 0;
          if (uploadCheckpoint2.partsMeta) {
            for (let i of Object.keys(uploadCheckpoint2.partsMeta)) {
              if (uploadCheckpoint2.partsMeta[i].isCompleted) {
                finishedBytes += uploadCheckpoint2.partSize;
              }
            }
          }
          let partsLoaded = {};
          let startTime = (/* @__PURE__ */ new Date()).getTime();
          resumeCallback({
            cancel: function() {
              isAbort = true;
              if (checkpointFile) {
                writeCheckpointFileSync(checkpointFile, uploadCheckpoint2);
              }
              _callback("Upload suspened", "The process of uploadFile is suspened, you can try again");
            },
            abort: function() {
              isAbort = true;
              abortRequest(uploadCheckpoint2, checkpointFile, "Upload isAbort", "The process of uploadFile is isAbort");
            }
          });
          let progressCallbacks = function(partNumber, loaded) {
            if (isAbort) {
              return;
            }
            finishedBytes += loaded;
            if (partsLoaded[partNumber]) {
              finishedBytes -= partsLoaded[partNumber];
            }
            partsLoaded[partNumber] = loaded;
            progressCallback(finishedBytes, uploadCheckpoint2.uploadFileStat.fileSize, ((/* @__PURE__ */ new Date()).getTime() - startTime) / 1e3);
          };
          let createProgressCallbackByPartNumber = function(partNumber) {
            return function(loaded, total, cost) {
              progressCallbacks(partNumber, loaded);
            };
          };
          let completedRequest = function() {
            if (finishedCount === uploadCheckpoint2.partCount) {
              if (!hasError) {
                if (checkpointFile) {
                  writeCheckpointFileSync(checkpointFile, uploadCheckpoint2);
                }
                let parts = [];
                for (let partNumber in uploadCheckpoint2.partsMeta) {
                  if ({}.hasOwnProperty.call(uploadCheckpoint2.partsMeta, partNumber)) {
                    parts.push({
                      PartNumber: partNumber,
                      ETag: uploadCheckpoint2.partsMeta[partNumber].etag
                    });
                  }
                }
                obsClient.completeMultipartUpload({
                  Bucket: uploadCheckpoint2.bucketName,
                  Key: uploadCheckpoint2.objectKey,
                  UploadId: uploadId2,
                  Parts: parts
                }, function(err, result) {
                  if (err || result.CommonMsg.Status >= 500) {
                    if (checkpointFile) {
                      _callback("IncompletedUpload", err ? err : transResultToError(result));
                    } else {
                      abortRequest(uploadCheckpoint2, checkpointFile, "UploadFileFailed", err ? err : transResultToError(result));
                    }
                  } else if (result.CommonMsg.Status >= 300 && result.CommonMsg.Status < 500) {
                    abortRequest(uploadCheckpoint2, checkpointFile, result.CommonMsg.Code, result.CommonMsg.Message);
                  } else {
                    if (checkpointFile) {
                      fs2.unlink(checkpointFile, function() {
                      });
                    }
                    _callback(null, null, result);
                  }
                });
              } else {
                if (checkpointFile) {
                  _callback("IncompletedUpload", "UploadFile finished with error, you can retry with the same parameters");
                } else {
                  abortRequest(uploadCheckpoint2, checkpointFile, "UploadFileFailed", "UploadFile finished with error!");
                }
              }
            }
          };
          let nextPartIndex = 0;
          let activeCount = 0;
          let checkpointDirty = false;
          let checkpointWriting = false;
          let getPartInfo = function(partIndex) {
            let partNumber = partIndex + 1;
            let offset = partIndex * uploadCheckpoint2.partSize;
            let currPartSize = partNumber === uploadCheckpoint2.partCount ? uploadCheckpoint2.uploadFileStat.fileSize - offset : uploadCheckpoint2.partSize;
            return { partNumber, offset, partSize: currPartSize };
          };
          let flushCheckpoint = function() {
            if (!checkpointFile) {
              return;
            }
            if (checkpointWriting) {
              checkpointDirty = true;
              return;
            }
            checkpointWriting = true;
            checkpointDirty = false;
            let data = JSON.stringify(uploadCheckpoint2);
            fs2.writeFile(checkpointFile, data, function(err) {
              checkpointWriting = false;
              if (err) {
                _callback("WriteCheckpointFileError", err);
                if (_log.isLevelEnabled("debug")) {
                  _log.runLog("debug", funcName, "Write checkpoint file failed and abort upload, uploadId " + uploadId2);
                }
                if (uploadCheckpoint2.uploadId) {
                  obsClient.abortMultipartUpload({
                    Bucket: uploadCheckpoint2.bucketName,
                    Key: uploadCheckpoint2.objectKey,
                    UploadId: uploadCheckpoint2.uploadId
                  }, function(e, r) {
                    if (!e && (r.CommonMsg.Status < 300 || r.CommonMsg.Status === 404)) {
                      fs2.unlink(checkpointFile, function() {
                      });
                    }
                  });
                } else {
                  fs2.unlink(checkpointFile, function() {
                  });
                }
                return;
              }
              if (checkpointDirty) {
                flushCheckpoint();
              }
            });
          };
          let scheduleNext = function() {
            if (isAbort) {
              return;
            }
            while (activeCount < taskNum && nextPartIndex < uploadCheckpoint2.partCount) {
              if (isAbort) {
                return;
              }
              uploadSinglePart(nextPartIndex);
              nextPartIndex++;
            }
          };
          let uploadSinglePart = function(partIndex) {
            let partInfo = getPartInfo(partIndex);
            let partNumber = partInfo.partNumber;
            if (uploadCheckpoint2.partsMeta[partNumber] && uploadCheckpoint2.partsMeta[partNumber].isCompleted) {
              finishedCount++;
              flushCheckpoint();
              completedRequest();
              return;
            }
            activeCount++;
            let offset = partInfo.offset;
            let currPartSize = partInfo.partSize;
            obsClient.uploadPart({
              Bucket: uploadCheckpoint2.bucketName,
              Key: uploadCheckpoint2.objectKey,
              PartNumber: partNumber,
              UploadId: uploadId2,
              SourceFile: uploadCheckpoint2.uploadFile,
              Offset: offset,
              PartSize: currPartSize,
              SseC: uploadCheckpoint2.sseC,
              SseCKey: uploadCheckpoint2.sseCKey,
              ProgressCallback: createProgressCallbackByPartNumber(partNumber)
            }, function(err, result) {
              if (isAbort) {
                return;
              }
              let partMeta = { offset, partSize: currPartSize };
              if (err || result.CommonMsg.Status >= 500) {
                partMeta.isCompleted = false;
                hasError = true;
              } else if (result.CommonMsg.Status >= 300 && result.CommonMsg.Status < 500) {
                isAbort = true;
                abortRequest(uploadCheckpoint2, checkpointFile, result.CommonMsg.Code, result.CommonMsg.Message);
                return;
              } else {
                partMeta.etag = result.InterfaceResult.ETag;
                partMeta.isCompleted = true;
              }
              uploadCheckpoint2.partsMeta[partNumber] = partMeta;
              if (_log.isLevelEnabled("debug")) {
                _log.runLog("debug", funcName, "Part " + String(partNumber) + " is finished, uploadId " + uploadId2);
              }
              uploadCheckpoint2.md5 = calculateUploadCheckpointMD5(uploadCheckpoint2);
              flushCheckpoint();
              finishedCount++;
              activeCount--;
              if (finishedCount === uploadCheckpoint2.partCount) {
                completedRequest();
              } else {
                scheduleNext();
              }
            });
          };
          scheduleNext();
        };
        let uploadId = uploadCheckpoint2.uploadId;
        if (!uploadId) {
          let contentType = uploadCheckpoint2.contentType ? uploadCheckpoint2.contentType : obsClient.util.mimeTypes[key.substring(key.lastIndexOf(".") + 1)];
          if (!contentType) {
            contentType = obsClient.util.mimeTypes[uploadFile.substring(uploadFile.lastIndexOf(".") + 1)];
          }
          obsClient.initiateMultipartUpload({
            Bucket: uploadCheckpoint2.bucketName,
            Key: uploadCheckpoint2.objectKey,
            ACL: uploadCheckpoint2.acl,
            Metadata: uploadCheckpoint2.metadata,
            WebsiteRedirectLocation: uploadCheckpoint2.websiteRedirectLocation,
            ContentType: contentType,
            SseKms: uploadCheckpoint2.sseKms,
            SseKmsKey: uploadCheckpoint2.sseKmsKey,
            SseC: uploadCheckpoint2.sseC,
            SseCKey: uploadCheckpoint2.sseCKey,
            Expires: uploadCheckpoint2.expires
          }, function(err, result) {
            if (err) {
              if (checkpointFile) {
                fs2.unlink(checkpointFile, function() {
                });
              }
              _callback("InitiateMultipartUploadFailed", err);
              return;
            }
            if (result.CommonMsg.Status >= 300) {
              if (checkpointFile) {
                fs2.unlink(checkpointFile, function() {
                });
              }
              _callback(result);
              return;
            }
            uploadId = result.InterfaceResult.UploadId;
            uploadCheckpoint2.uploadId = uploadId;
            uploadCheckpoint2.md5 = calculateUploadCheckpointMD5(uploadCheckpoint2);
            if (_log.isLevelEnabled("debug")) {
              _log.runLog("debug", funcName, "Claim a new upload id " + uploadId);
            }
            if (checkpointFile && !writeCheckpointFileSync(checkpointFile, uploadCheckpoint2)) {
              return;
            }
            startToUploadFile(uploadId);
          });
        } else {
          startToUploadFile(uploadId);
        }
      });
      let uploadCheckpoint;
      let partSize = parseInt(param.PartSize, 10);
      let partCount;
      if (fileSize === 0) {
        partSize = 0;
        partCount = 1;
      } else {
        if (isNaN(partSize) || partSize < MIN_UPLOAD_PART_SIZE || partSize > MAX_UPLOAD_PART_SIZE) {
          partSize = DEFAULT_UPLOAD_PART_SIZE;
        }
        partCount = Math.floor(fileSize / partSize);
        if (partCount > MAX_UPLOAD_PART_COUNT) {
          partCount = MAX_UPLOAD_PART_COUNT;
          partSize = Math.ceil(fileSize / partCount);
        } else {
          if (fileSize % partSize !== 0) {
            partCount++;
          }
        }
      }
      if (_log.isLevelEnabled("debug")) {
        _log.runLog("debug", funcName, "Total parts count " + partCount);
      }
      uploadCheckpoint = { bucketName: bucket, objectKey: key, uploadFile, partSize, partCount };
      uploadCheckpoint.contentType = param.ContentType;
      uploadCheckpoint.acl = param.ACL;
      uploadCheckpoint.websiteRedirectLocation = param.WebsiteRedirectLocation;
      uploadCheckpoint.sseKms = param.SseKms;
      uploadCheckpoint.sseKmsKey = param.SseKmsKey;
      uploadCheckpoint.sseC = param.sseC;
      uploadCheckpoint.sseCKey = param.SseCKey;
      uploadCheckpoint.metadata = param.Metadata;
      uploadCheckpoint.expires = param.Expires;
      uploadCheckpoint.md5 = calculateUploadCheckpointMD5(uploadCheckpoint);
      uploadCheckpoint.uploadFileStat = { fileSize, lastModified: fstat.mtime.toUTCString() };
      if (checkpointFile) {
        if (!fs2.existsSync(checkpointFile)) {
          eventEmitter.on("start to writeFile", function() {
            fs2.writeFile(checkpointFile, JSON.stringify(uploadCheckpoint), function(err) {
              if (err) {
                _callback("WriteCheckpointFileError", err);
                return;
              }
              eventEmitter.emit("start to uploadFile", uploadCheckpoint);
            });
          });
          if (enableCheckSum) {
            obsClient.util.fileMD5(uploadFile, function(err, checkSum) {
              if (err) {
                checkSum = "";
              }
              uploadCheckpoint.uploadFileStat.checkSum = checkSum;
              eventEmitter.emit("start to writeFile");
            });
          } else {
            eventEmitter.emit("start to writeFile");
          }
        } else {
          fs2.readFile(checkpointFile, function(err, data) {
            if (err) {
              fs2.unlink(checkpointFile, function() {
              });
              _callback("ReadCheckpointFileError", err);
              return;
            }
            try {
              uploadCheckpoint = JSON.parse(data);
            } catch (e) {
              fs2.unlink(checkpointFile, function() {
              });
              _callback("ParseCheckpointFileError", e);
              return;
            }
            if (!uploadCheckpoint || uploadCheckpoint.bucketName !== bucket || uploadCheckpoint.objectKey !== key || uploadCheckpoint.uploadFile !== uploadFile || !uploadCheckpoint.uploadFileStat || uploadCheckpoint.uploadFileStat.fileSize !== fstat.size || uploadCheckpoint.uploadFileStat.lastModified !== fstat.mtime.toUTCString() || uploadCheckpoint.md5 !== calculateUploadCheckpointMD5(uploadCheckpoint)) {
              abortRequest(uploadCheckpoint, checkpointFile, "CheckpointFileInvalid", "CheckpointFile is invalid!");
              return;
            }
            if (uploadCheckpoint.uploadFileStat.checkSum) {
              obsClient.util.fileMD5(uploadFile, function(err2, checkSum) {
                if (err2 || checkSum !== uploadCheckpoint.uploadFileStat.checkSum) {
                  abortRequest(uploadCheckpoint, checkpointFile, "CheckpointFileInvalid", "CheckpointFile is invalid!");
                  return;
                }
                eventEmitter.emit("start to uploadFile", uploadCheckpoint);
              });
            } else {
              eventEmitter.emit("start to uploadFile", uploadCheckpoint);
            }
          });
        }
      } else {
        eventEmitter.emit("start to uploadFile", uploadCheckpoint);
      }
    };
    ObsClient2.prototype.downloadFile = function(param, callback) {
      param = param || {};
      let _log = this.log;
      let obsClient = this;
      let funcName = "downloadFile";
      let start = (/* @__PURE__ */ new Date()).getTime();
      let progressCallback = param.ProgressCallback || function() {
      };
      let resumeCallback = param.ResumeCallback || function() {
      };
      callback = callback || function() {
      };
      let _callback = function(code, message, result) {
        if (_log.isLevelEnabled("info")) {
          _log.runLog("info", funcName, "ObsClient cost " + ((/* @__PURE__ */ new Date()).getTime() - start) + " ms");
        }
        if (typeof code === "string") {
          if (message) {
            code += ":" + String(message);
          }
          callback(code, result);
        } else {
          callback(code ? code.CommonMsg.Code + ":" + code.CommonMsg.Message : null, result);
        }
      };
      _log.runLog("debug", funcName, "enter " + funcName + "...");
      let bucket = param.Bucket;
      if (!bucket) {
        _log.runLog("error", funcName, "Bucket is a required element!");
        _callback("InvalidArgument", "Bucket is a required element!");
        return;
      }
      bucket = String(bucket);
      let key = param.Key;
      if (!key) {
        _log.runLog("error", funcName, "Key is a required element!");
        _callback("InvalidArgument", "Key is a required element!");
        return;
      }
      key = String(key);
      let pathLib = require("path");
      let downloadFile;
      if (!param.DownloadFile) {
        downloadFile = require("process").cwd() + pathLib.sep + key;
        _log.runLog("info", funcName, "DownloadFile is not set, will put file to path:" + downloadFile + ", by default");
      } else {
        downloadFile = String(param.DownloadFile);
      }
      let tmpSuffix = ".obsnodejssdk.tmp";
      let chkSuffix = ".obsnodejssdk.chkpt";
      let downloadTempFile = downloadFile + tmpSuffix;
      let fs2 = require("fs");
      let taskNum = parseInt(param.TaskNum, 10) || 10;
      let ensureAgentMaxSockets = function(taskNum2) {
        if (obsClient.util.httpAgent && obsClient.util.httpAgent.maxSockets !== void 0 && obsClient.util.httpAgent.maxSockets < taskNum2) {
          obsClient.util.httpAgent.maxSockets = taskNum2;
        }
        if (obsClient.util.httpsAgent && obsClient.util.httpsAgent.maxSockets !== void 0 && obsClient.util.httpsAgent.maxSockets < taskNum2) {
          obsClient.util.httpsAgent.maxSockets = taskNum2;
        }
      };
      ensureAgentMaxSockets(taskNum);
      let initWriteAndClose4DownloadTmpFile = function(tmpFileFd, tmpFile, tmpFileSize, callback2) {
        let buffer = Buffer.from("1", "utf8");
        let start2 = (/* @__PURE__ */ new Date()).getTime();
        fs2.write(tmpFileFd, buffer, 0, 1, tmpFileSize - 1, (werr) => {
          _log.runLog("debug", "prepareDownloadTempFile", ` prepare ${tmpFile} cost ` + ((/* @__PURE__ */ new Date()).getTime() - start2) + " ms");
          if (werr) {
            _log.runLog("error", "prepareDownloadTempFile", `ftruncate temp file:${tmpFile} failed , and cost: ${((/* @__PURE__ */ new Date()).getTime() - start2) / 1e3}`);
            _log.runLog("error", "prepareDownloadTempFile", `ftruncate temp file:${tmpFile} failed , err:${werr.stack}`);
            fs2.unlinkSync(tmpFile);
            return callback2(false, tmpFile);
          }
          fs2.close(tmpFileFd, (err) => {
            if (err) {
              _log.runLog("error", "prepareDownloadTempFile", `close fd failed, err:${err.stack}`);
              fs2.unlinkSync(tmpFile);
              return callback2(false, tmpFile);
            }
            return callback2(true, tmpFile);
          });
        });
      };
      let initDownloadTmpFile = function(tmpFile, tmpFileSize, callback2) {
        fs2.open(tmpFile, "w", (oerr, fd) => {
          if (oerr) {
            _log.runLog("error", "prepareDownloadTempFile", `create temp download file ${tmpFile}  failed, error:${oerr.stack}`);
            _callback("InnerError", `create temp download file ${tmpFile}  failed, error:${oerr.stack}`);
            return callback2(false, tmpFile);
          }
          let start2 = (/* @__PURE__ */ new Date()).getTime();
          fs2.ftruncate(fd, tmpFileSize, (terr) => {
            if (terr) {
              initWriteAndClose4DownloadTmpFile(fd, tmpFile, tmpFileSize, callback2);
            } else {
              _log.runLog("debug", "prepareDownloadTempFile", ` prepare ${tmpFile} cost ` + ((/* @__PURE__ */ new Date()).getTime() - start2) + " ms");
              fs2.close(fd, (err) => {
                if (err) {
                  _log.runLog("error", "prepareDownloadTempFile", `close fd failed, err:${err.stack}`);
                  fs2.unlinkSync(tmpFile);
                  return callback2(false, tmpFile);
                }
                return callback2(true, tmpFile);
              });
            }
          });
        });
      };
      const prepareDownloadTempFile = util.promisify((tmpFile, tmpFileSize, callback2) => {
        if (fs2.existsSync(tmpFile)) {
          try {
            fs2.unlinkSync(tmpFile);
          } catch (e) {
            _log.runLog("error", "prepareDownloadTempFile", `delete ${tmpFile} file failed , exception: ${e}`);
            _callback("DeleteTempFileError", `delete ${tmpFile} file failed , exception: ${e}`);
            return;
          }
        }
        initDownloadTmpFile(tmpFile, tmpFileSize, callback2);
      });
      let mkdirsSync = function(dirname) {
        if (fs2.existsSync(dirname)) {
          return true;
        } else {
          if (mkdirsSync(pathLib.dirname(dirname))) {
            fs2.mkdirSync(dirname);
            return true;
          }
        }
      };
      obsClient.getObjectMetadata({
        Bucket: bucket,
        Key: key,
        VersionId: param.VersionId,
        SseC: param.SseC,
        SseCKey: param.SseCKey
      }, function(err, result) {
        _log.runLog("debug", funcName, ` getObjectMetadata of ${key} cost ` + ((/* @__PURE__ */ new Date()).getTime() - start) + " ms");
        let enableCheckpoint = param.EnableCheckpoint;
        let checkpointFile = null;
        if (enableCheckpoint) {
          checkpointFile = param.CheckpointFile;
          checkpointFile = checkpointFile && checkpointFile !== "" ? String(checkpointFile) : downloadFile + chkSuffix;
          let checkPointFileDir = pathLib.dirname(checkpointFile);
          if (!fs2.existsSync(checkPointFileDir)) {
            mkdirsSync(checkPointFileDir);
          }
        }
        let tempFileDir = pathLib.dirname(downloadTempFile);
        if (!fs2.existsSync(tempFileDir)) {
          mkdirsSync(tempFileDir);
        }
        if (err || result.CommonMsg.Status >= 500) {
          _log.runLog("warn", funcName, "the peer server occur exception!");
          _callback("GetObjectSizeError", err);
          return;
        }
        if (result.CommonMsg.Status >= 300 && result.CommonMsg.Status < 500) {
          _log.runLog("warn", funcName, result.CommonMsg.Message);
          _callback(result);
          return;
        }
        let objectSize = parseInt(result.InterfaceResult.ContentLength, 10);
        if (objectSize === 0) {
          fs2.writeFileSync(downloadFile, Buffer.from(""));
          callback(null, result);
          return;
        }
        let objestStat = result;
        let events = require("events");
        let eventEmitter = new events.EventEmitter();
        let calculateDownloadCheckpointMD5 = function(downloadCheckpoint2) {
          let data = [];
          data.push(downloadCheckpoint2.bucketName);
          data.push(downloadCheckpoint2.objectKey);
          data.push(downloadCheckpoint2.downloadFile);
          data.push(String(downloadCheckpoint2.partSize));
          data.push(String(downloadCheckpoint2.partCount));
          if (downloadCheckpoint2.versionId) {
            data.push(downloadCheckpoint2.versionId);
          }
          if (downloadCheckpoint2.ifMatch) {
            data.push(downloadCheckpoint2.ifMatch);
          }
          if (downloadCheckpoint2.ifModifiedSince) {
            data.push(downloadCheckpoint2.ifModifiedSince);
          }
          if (downloadCheckpoint2.ifNoneMatch) {
            data.push(downloadCheckpoint2.ifNoneMatch);
          }
          if (downloadCheckpoint2.ifUnmodifiedSince) {
            data.push(downloadCheckpoint2.ifUnmodifiedSince);
          }
          if (downloadCheckpoint2.sseC) {
            data.push(downloadCheckpoint2.sseC);
          }
          if (downloadCheckpoint2.sseCKey) {
            data.push(downloadCheckpoint2.sseCKey);
          }
          if (downloadCheckpoint2.partsMeta && downloadCheckpoint2.partsMeta instanceof Object) {
            for (let key2 in downloadCheckpoint2.partsMeta) {
              if ({}.hasOwnProperty.call(downloadCheckpoint2.partsMeta, key2)) {
                data.push(String(key2));
                let partMeta = downloadCheckpoint2.partsMeta[key2];
                if (partMeta) {
                  data.push(String(partMeta.startPos));
                  data.push(String(partMeta.endPos));
                  data.push(String(partMeta.isCompleted));
                }
              }
            }
          }
          return obsClient.util.bufMD5(Buffer.from(data.join(""), "utf8"));
        };
        let writeCheckpointFileSync = function(checkpointFile2, downloadCheckpoint2) {
          try {
            if (fs2.existsSync(downloadTempFile)) {
              let tempFileStat = fs2.statSync(downloadTempFile);
              if (!downloadCheckpoint2.tempFileStatus) {
                downloadCheckpoint2.tempFileStatus = {};
              }
              downloadCheckpoint2.tempFileStatus.fileName = downloadTempFile;
              downloadCheckpoint2.tempFileStatus.fileSize = tempFileStat.size;
              downloadCheckpoint2.tempFileStatus.lastModified = tempFileStat.mtime.toUTCString();
            }
            fs2.writeFileSync(checkpointFile2, JSON.stringify(downloadCheckpoint2));
            return true;
          } catch (e) {
            fs2.unlink(checkpointFile2, function() {
            });
            fs2.unlink(downloadTempFile, function() {
            });
            _callback("WriteCheckpointFileError", e);
            _log.runLog("error", funcName, "Write checkpoint file failed, err: " + e);
            return false;
          }
        };
        eventEmitter.on("start to downloadFile", function(downloadCheckpoint2) {
          if (!downloadCheckpoint2) {
            downloadCheckpoint2 = {};
          }
          if (!downloadCheckpoint2.partsMeta) {
            downloadCheckpoint2.partsMeta = {};
          }
          _log.runLog("debug", funcName, "Begin to downloadFile from OBS to:" + downloadFile);
          let finishedCount = 0;
          let hasError = false;
          let isAbort = false;
          let finishedBytes = 0;
          if (downloadCheckpoint2.partsMeta) {
            for (let i of Object.keys(downloadCheckpoint2.partsMeta)) {
              if (downloadCheckpoint2.partsMeta[i].isCompleted) {
                finishedBytes += downloadCheckpoint2.partSize;
              }
            }
          }
          let partsLoaded = {};
          let startTime = (/* @__PURE__ */ new Date()).getTime();
          resumeCallback({
            cancel: function() {
              isAbort = true;
              if (checkpointFile) {
                writeCheckpointFileSync(checkpointFile, downloadCheckpoint2);
              }
              _callback("Download suspened", "The process of downloadFile is suspened, you can try again");
            }
          });
          let progressCallbacks = function(partNumber, loaded) {
            if (isAbort) {
              return;
            }
            finishedBytes += loaded;
            if (partsLoaded[partNumber]) {
              finishedBytes -= partsLoaded[partNumber];
            }
            partsLoaded[partNumber] = loaded;
            progressCallback(finishedBytes, downloadCheckpoint2.objectStatus.objectSize, ((/* @__PURE__ */ new Date()).getTime() - startTime) / 1e3);
          };
          let createProgressCallbackByStartPart = function(partNumber) {
            return function(loaded, total, cost) {
              progressCallbacks(partNumber, loaded);
            };
          };
          let tryCompletedDownload = function() {
            if (finishedCount !== downloadCheckpoint2.partCount) {
              return;
            }
            _log.runLog("debug", funcName, ` getObject of ${key} cost ` + ((/* @__PURE__ */ new Date()).getTime() - start) + " ms");
            if (!hasError) {
              if (checkpointFile) {
                writeCheckpointFileSync(checkpointFile, downloadCheckpoint2);
              }
              fs2.rename(downloadTempFile, downloadFile, function(err2) {
                if (err2) {
                  _log.runLog("error", "completedDownload", `DownloadFile finished but rename temp file error: ${err2.stack}`);
                  if (checkpointFile) {
                    if (!writeCheckpointFileSync(checkpointFile, downloadCheckpoint2)) {
                      return;
                    }
                    _callback("IncompletedDownload", `you can retry with the same parameters, DownloadFile finished but rename temp file error: ${err2.stack}`);
                  } else {
                    try {
                      fs2.unlinkSync(downloadTempFile);
                    } catch (e) {
                    }
                    _callback("DownloadFileFailed", `DownloadFile finished but rename temp file error: ${err2.stack}`);
                  }
                  return;
                }
                if (checkpointFile) {
                  try {
                    fs2.unlinkSync(checkpointFile);
                  } catch (e) {
                  }
                }
                if (result && result.InterfaceResult) {
                  delete result.InterfaceResult.ContentLength;
                }
                _callback(null, null, result);
              });
            } else {
              if (checkpointFile) {
                if (!writeCheckpointFileSync(checkpointFile, downloadCheckpoint2)) {
                  return;
                }
                _callback("IncompletedDownload", "DownloadFile finished with error, you can retry with the same parameters");
              } else {
                try {
                  fs2.unlinkSync(downloadTempFile);
                } catch (e) {
                }
                _callback("DownloadFileFailed", "DownloadFile finished with error");
              }
            }
          };
          let nextPartIndex = 0;
          let activeCount = 0;
          let checkpointDirty = false;
          let checkpointWriting = false;
          let getDownloadPartInfo = function(partIndex) {
            let partNumber = partIndex + 1;
            let startPos = partIndex * downloadCheckpoint2.partSize;
            let endPos = partNumber === downloadCheckpoint2.partCount ? downloadCheckpoint2.objectStatus.objectSize - 1 : partNumber * downloadCheckpoint2.partSize - 1;
            return { partNumber, startPos, endPos };
          };
          let flushDownloadCheckpoint = function() {
            if (!checkpointFile) {
              return;
            }
            if (checkpointWriting) {
              checkpointDirty = true;
              return;
            }
            checkpointWriting = true;
            checkpointDirty = false;
            fs2.stat(downloadTempFile, function(statErr, stat) {
              if (!statErr) {
                if (!downloadCheckpoint2.tempFileStatus) {
                  downloadCheckpoint2.tempFileStatus = {};
                }
                downloadCheckpoint2.tempFileStatus.fileName = downloadTempFile;
                downloadCheckpoint2.tempFileStatus.fileSize = stat.size;
                downloadCheckpoint2.tempFileStatus.lastModified = stat.mtime.toUTCString();
              }
              let data = JSON.stringify(downloadCheckpoint2);
              fs2.writeFile(checkpointFile, data, function(err2) {
                checkpointWriting = false;
                if (err2) {
                  _callback("WriteCheckpointFileError", err2);
                  _log.runLog("error", funcName, "Write checkpoint file failed, err: " + err2);
                  return;
                }
                if (checkpointDirty) {
                  flushDownloadCheckpoint();
                }
              });
            });
          };
          let scheduleNextDownload = function() {
            if (isAbort) {
              return;
            }
            while (activeCount < taskNum && nextPartIndex < downloadCheckpoint2.partCount) {
              if (isAbort) {
                return;
              }
              downloadSinglePart(nextPartIndex);
              nextPartIndex++;
            }
          };
          let downloadSinglePart = function(partIndex) {
            let partInfo = getDownloadPartInfo(partIndex);
            let partNumber = partInfo.partNumber;
            if (downloadCheckpoint2.partsMeta[partNumber] && downloadCheckpoint2.partsMeta[partNumber].isCompleted) {
              finishedCount++;
              flushDownloadCheckpoint();
              tryCompletedDownload();
              return;
            }
            activeCount++;
            let startPos = partInfo.startPos;
            let endPos = partInfo.endPos;
            let partStartTime = (/* @__PURE__ */ new Date()).getTime();
            obsClient.getObject({
              Bucket: downloadCheckpoint2.bucketName,
              Key: downloadCheckpoint2.objectKey,
              VersionId: downloadCheckpoint2.versionId,
              Range: "bytes=" + startPos + "-" + endPos,
              SaveAsStream: true,
              IfMatch: downloadCheckpoint2.ifMatch,
              IfModifiedSince: downloadCheckpoint2.ifModifiedSince,
              IfNoneMatch: downloadCheckpoint2.ifNoneMatch,
              IfUnmodifiedSince: downloadCheckpoint2.ifUnmodifiedSince,
              SseC: downloadCheckpoint2.sseC,
              SseCKey: downloadCheckpoint2.sseCKey,
              ProgressCallback: createProgressCallbackByStartPart(partNumber)
            }, function(err2, result2) {
              _log.runLog("debug", funcName, ` get part data, first to get the response, cost ` + ((/* @__PURE__ */ new Date()).getTime() - partStartTime) + " ms");
              let partMeta = { startPos, endPos };
              if (err2 || result2.CommonMsg.Status >= 500) {
                partMeta.isCompleted = false;
                hasError = true;
                downloadCheckpoint2.partsMeta[partNumber] = partMeta;
                downloadCheckpoint2.md5 = calculateDownloadCheckpointMD5(downloadCheckpoint2);
                flushDownloadCheckpoint();
                finishedCount++;
                activeCount--;
                _callback("DownloadFileFailed", "the peer server occur exception!");
                _log.runLog("warn", funcName, "the peer server occur exception!");
                scheduleNextDownload();
                tryCompletedDownload();
              } else if (result2.CommonMsg.Status >= 300 && result2.CommonMsg.Status < 500) {
                isAbort = true;
                _callback(result2);
                _log.runLog("warn", funcName, result2.CommonMsg.Message);
                return;
              } else {
                let stream;
                try {
                  let res = result2.InterfaceResult.Content;
                  stream = fs2.createWriteStream(downloadTempFile, {
                    flags: "r+",
                    start: startPos,
                    autoClose: true
                  });
                  stream.on("error", (streamErr) => {
                    hasError = true;
                    partMeta.isCompleted = false;
                    downloadCheckpoint2.partsMeta[partNumber] = partMeta;
                    downloadCheckpoint2.md5 = calculateDownloadCheckpointMD5(downloadCheckpoint2);
                    flushDownloadCheckpoint();
                    finishedCount++;
                    activeCount--;
                    _log.runLog("warn", funcName, `write to downloadTempFile occur exception : ${streamErr.stack}`);
                    _callback("DownloadFileFailed", `write to downloadTempFile occur exception : ${streamErr.stack}`);
                    delete result2.InterfaceResult.Content;
                    scheduleNextDownload();
                    tryCompletedDownload();
                  });
                  res.on("error", (resErr) => {
                    hasError = true;
                    try {
                      stream.close();
                    } catch (error) {
                      _log.runLog("warn", funcName, "close downloadTempFile stream failed!");
                    }
                    partMeta.isCompleted = false;
                    downloadCheckpoint2.partsMeta[partNumber] = partMeta;
                    downloadCheckpoint2.md5 = calculateDownloadCheckpointMD5(downloadCheckpoint2);
                    flushDownloadCheckpoint();
                    finishedCount++;
                    activeCount--;
                    _log.runLog("warn", funcName, `getObject occur exception during the processing data time : ${resErr.stack}!`);
                    _callback("DownloadFileFailed", `getObject occur exception during the processing data time : ${resErr.stack}!`);
                    delete result2.InterfaceResult.Content;
                    scheduleNextDownload();
                    tryCompletedDownload();
                  }).on("end", () => {
                    if (!res.complete) {
                      hasError = true;
                      partMeta.isCompleted = false;
                      _log.runLog("warn", funcName, "getObject occur exception that does not complete the data transmission!");
                      _callback("DownloadFileFailed", "getObject occur exception that does not complete the data transmission!");
                      delete result2.InterfaceResult.Content;
                    } else {
                      partMeta.isCompleted = true;
                    }
                    downloadCheckpoint2.partsMeta[partNumber] = partMeta;
                    downloadCheckpoint2.md5 = calculateDownloadCheckpointMD5(downloadCheckpoint2);
                    flushDownloadCheckpoint();
                    finishedCount++;
                    activeCount--;
                    scheduleNextDownload();
                    tryCompletedDownload();
                  });
                  res.pipe(stream, { end: true });
                } catch (e) {
                  hasError = true;
                  partMeta.isCompleted = false;
                  downloadCheckpoint2.partsMeta[partNumber] = partMeta;
                  downloadCheckpoint2.md5 = calculateDownloadCheckpointMD5(downloadCheckpoint2);
                  flushDownloadCheckpoint();
                  finishedCount++;
                  activeCount--;
                  _log.runLog("warn", funcName, "write to downloadTempFile occering execption:" + e);
                  scheduleNextDownload();
                  tryCompletedDownload();
                }
              }
            });
          };
          scheduleNextDownload();
        });
        let downloadCheckpoint;
        let _tmpDownloadCheckpoint;
        let partSize = parseInt(param.PartSize, 10);
        if (isNaN(partSize) || partSize < MIN_DOWNLOAD_PART_SIZE || partSize > MAX_DOWNLOAD_PART_SIZE) {
          partSize = DEFAULT_DOWNLOAD_PART_SIZE;
        }
        let partCount = objectSize % partSize === 0 ? Math.floor(objectSize / partSize) : Math.floor(objectSize / partSize) + 1;
        _log.runLog("debug", funcName, "Total parts count " + partCount);
        downloadCheckpoint = { bucketName: bucket, objectKey: key, downloadFile, partSize, partCount };
        downloadCheckpoint.versionId = param.VersionId;
        downloadCheckpoint.ifMatch = param.IfMatch;
        downloadCheckpoint.ifModifiedSince = param.IfModifiedSince;
        downloadCheckpoint.ifNoneMatch = param.IfNoneMatch;
        downloadCheckpoint.ifUnmodifiedSince = param.IfUnmodifiedSince;
        downloadCheckpoint.sseC = param.SseC;
        downloadCheckpoint.sseCKey = param.SseCKey;
        downloadCheckpoint.md5 = calculateDownloadCheckpointMD5(downloadCheckpoint);
        downloadCheckpoint.objectStatus = { objectSize, lastModified: objestStat.InterfaceResult.LastModified, etag: objestStat.InterfaceResult.ETag };
        let tryContinueDownload_noChkFile = function() {
          fs2.writeFile(checkpointFile, JSON.stringify(downloadCheckpoint), function(err2) {
            if (err2) {
              _log.runLog("error", funcName, `failed to write to checkpointFile: ${err2.stack}`);
              _callback("WriteCheckpointFileError", `failed to write to checkpointFile: ${err2.stack}`);
              return;
            }
            prepareDownloadTempFile(downloadTempFile, objectSize, (isPrepareSucceed, tmpFile) => {
              if (isPrepareSucceed) {
                eventEmitter.emit("start to downloadFile", downloadCheckpoint);
              }
            }).catch((reason) => {
              _log.runLog("error", funcName, "failed to download file: " + key + ", reason: " + reason);
            });
          });
        };
        let verifyDownloadTempFileStatus = function(tempFileStatusInChk) {
          if (!tempFileStatusInChk || !tempFileStatusInChk.fileName || !tempFileStatusInChk.lastModified || !tempFileStatusInChk.fileSize) {
            _log.runLog("warn", "verifyTempFileStatus", " tempFileStatus infomation is not integrity.");
            return false;
          }
          if (!fs2.existsSync(downloadTempFile)) {
            _log.runLog("warn", "verifyTempFileStatus", downloadTempFile + " does not exist.");
            return false;
          }
          let tempFileStat = fs2.statSync(downloadTempFile);
          if (tempFileStatusInChk.fileName !== downloadTempFile || tempFileStatusInChk.lastModified !== tempFileStat.mtime.toUTCString() || tempFileStatusInChk.fileSize !== tempFileStat.size) {
            _log.runLog("warn", "verifyTempFileStatus", " the tempFileStatus information in checkpointfile is not consistent.");
            return false;
          }
          return true;
        };
        let tryContinueDownload_hasChkFile = function() {
          fs2.readFile(checkpointFile, function(err2, data) {
            _tmpDownloadCheckpoint = downloadCheckpoint;
            if (err2) {
              _log.runLog("error", funcName, `read checkpointFile occur error: ${err2.stack}`);
              fs2.unlink(checkpointFile, function() {
              });
              _callback("ReadCheckpointFileError", `read checkpointFile occur error: ${err2.stack}`);
            } else {
              try {
                downloadCheckpoint = JSON.parse(data);
              } catch (e) {
                _log.runLog("error", funcName, "pasre checkpointFile data occur exception : " + e);
                fs2.unlink(checkpointFile, function() {
                });
                _callback("ParseCheckpointFileError", "pasre checkpointFile data occur exception : " + e);
                return;
              }
            }
            if (!downloadCheckpoint || downloadCheckpoint.bucketName !== bucket || downloadCheckpoint.objectKey !== key || downloadCheckpoint.downloadFile !== downloadFile || !downloadCheckpoint.objectStatus || downloadCheckpoint.objectStatus.objectSize !== objectSize || downloadCheckpoint.objectStatus.lastModified !== objestStat.InterfaceResult.LastModified || downloadCheckpoint.objectStatus.etag !== objestStat.InterfaceResult.ETag || !verifyDownloadTempFileStatus(downloadCheckpoint.tempFileStatus) || downloadCheckpoint.md5 !== calculateDownloadCheckpointMD5(downloadCheckpoint)) {
              fs2.unlink(checkpointFile, function() {
              });
              _log.runLog("warn", funcName, "CheckpointFile is invalid!");
              downloadCheckpoint = _tmpDownloadCheckpoint;
              prepareDownloadTempFile(downloadTempFile, objectSize, (isPrepareSucceed, tmpFile) => {
                if (isPrepareSucceed) {
                  eventEmitter.emit("start to downloadFile", downloadCheckpoint);
                }
              }).catch((reason) => {
                _log.runLog("error", funcName, "failed to download file: " + key + ", reason: " + reason);
              });
            } else {
              _log.runLog("debug", funcName, "CheckpointFile is valid!");
              eventEmitter.emit("start to downloadFile", downloadCheckpoint);
            }
          });
        };
        let tryContinueDownload = function() {
          if (!fs2.existsSync(checkpointFile)) {
            tryContinueDownload_noChkFile();
          } else {
            tryContinueDownload_hasChkFile();
          }
        };
        if (checkpointFile) {
          tryContinueDownload();
        } else {
          prepareDownloadTempFile(downloadTempFile, objectSize, (isPrepareSucceed, tmpFile) => {
            if (isPrepareSucceed) {
              eventEmitter.emit("start to downloadFile", downloadCheckpoint);
            }
          }).catch((reason) => {
            _log.runLog("error", funcName, "failed to download file: " + key + ", reason: " + reason);
          });
        }
      });
    };
    function isFunction(obj) {
      return Object.prototype.toString.call(obj) === "[object Function]";
    }
    function createPromise(current) {
      return function(param, callback) {
        if (isFunction(param)) {
          current.call(this, null, param);
          return;
        }
        if (isFunction(callback)) {
          current.call(this, param, callback);
          return;
        }
        let that = this;
        return new Promise(function(resolve, reject) {
          current.call(that, param, function(err, result) {
            if (err) {
              return reject(err);
            }
            resolve(result);
          });
        });
      };
    }
    if (isFunction(Promise)) {
      for (let key in ObsClient2.prototype) {
        if ({}.hasOwnProperty.call(ObsClient2.prototype, key)) {
          let current = ObsClient2.prototype[key];
          ObsClient2.prototype[key] = createPromise(current);
        }
      }
    }
    ObsClient2.prototype.close = function() {
      if (this.util) {
        this.util.close();
        delete this.util;
      }
    };
    ObsClient2.prototype.refreshShadowClient = function() {
      if (this.util) {
        this.util.refreshShadowClient();
      }
    };
    ObsClient2.prototype.exec = function(funcName, param, callback) {
      let _log = this.log;
      if (_log.isLevelEnabled("info")) {
        _log.runLog("info", funcName, "enter " + funcName + "...");
      }
      let start = (/* @__PURE__ */ new Date()).getTime();
      param = param || {};
      let _callback = function(err, msg) {
        if (_callback.$called) {
          return;
        }
        _callback.$called = true;
        if (_log.isLevelEnabled("info")) {
          _log.runLog("info", funcName, "ObsClient cost " + ((/* @__PURE__ */ new Date()).getTime() - start) + " ms");
        }
        if (err && !(err instanceof Error)) {
          err = new Error(err);
        }
        callback(err, msg);
      };
      this.util.exec(funcName, param, _callback);
    };
    ObsClient2.prototype.initLog = function(param) {
      param = param || {};
      this.log.initLog(param.file_full_path, param.max_log_size, param.backups, param.level, param.log_to_console, param.name, param.logger);
      if (this.log.isLevelEnabled("warn")) {
        let msg = ["[OBS SDK Version=" + this.util.obsSdkVersion];
        if (this.util.server) {
          let port = this.util.port ? ":" + this.util.port : "";
          msg.push("Endpoint=" + (this.util.is_secure ? "https" : "http") + "://" + this.util.server + port);
        }
        msg.push("Access Mode=" + (this.util.path_style ? "Path" : "Virtual Hosting") + "]");
        this.log.runLog("warn", "init", msg.map(function(m) {
          return "[" + m + "]";
        }).join(""));
      }
    };
    ObsClient2.prototype.factory = function(param) {
      this.log = new LogUtil();
      this.util = new Utils(this.log);
      param = param || {};
      this.util.initFactory(
        param.access_key_id,
        param.secret_access_key,
        param.is_secure,
        param.server,
        param.path_style,
        param.signature,
        param.region,
        param.port,
        param.max_retry_count,
        param.timeout,
        param.ssl_verify,
        param.long_conn_param,
        param.security_token,
        param.is_signature_negotiation,
        param.is_cname,
        param.max_connections,
        param.http_agent,
        param.https_agent,
        param.user_agent,
        param.third_http_lib,
        param.no_proxy_list,
        param.is_shadow_client,
        param.iam_domain,
        param.shadow_expires,
        param.verify_host_name
      );
    };
    ObsClient2.prototype.refresh = function(access_key_id, secret_access_key, security_token, is_shadow_client) {
      this.util.refresh(access_key_id, secret_access_key, security_token, is_shadow_client);
    };
    ObsClient2.prototype.enums = enums;
    ObsClient2.prototype.createV2SignedUrlSync = function(param) {
      return this.util.createV2SignedUrlSync(param);
    };
    ObsClient2.prototype.createV4SignedUrlSync = function(param) {
      return this.util.createV4SignedUrlSync(param);
    };
    ObsClient2.prototype.createSignedUrlSync = function(param) {
      return this.util.createSignedUrlSync(param);
    };
    ObsClient2.prototype.createV4PostSignatureSync = function(param) {
      return this.util.createV4PostSignatureSync(param);
    };
    ObsClient2.prototype.createPostSignatureSync = function(param) {
      return this.util.createPostSignatureSync(param);
    };
    for (let key in ObsClient2.prototype) {
      if ({}.hasOwnProperty.call(ObsClient2.prototype, key)) {
        ObsClient2.prototype[capitalize(key)] = ObsClient2.prototype[key];
      }
    }
    for (let key in ObsClient2.prototype) {
      if ({}.hasOwnProperty.call(ObsClient2.prototype, key)) {
        let index = key.indexOf("Configuration");
        if (index > 0 && index + "Configuration".length === key.length) {
          ObsClient2.prototype[key.slice(0, index)] = ObsClient2.prototype[key];
        }
      }
    }
    module2.exports = ObsClient2;
  }
});

// src/worker.js
var readline = require("node:readline");
var nodeCrypto = require("node:crypto");
var fs = require("node:fs");
var path = require("node:path");
var https = require("node:https");
var ObsClient = require_obs();
var AK_SECRET = "access_key_id";
var SK_SECRET = "secret_access_key";
var REQUEST_TIMEOUT_SECONDS = 60;
var MAX_REPLY_BYTES = 900 * 1024;
var DEFAULT_LIST_KEYS = 200;
var MAX_LIST_KEYS = 1e3;
var DEFAULT_LINK_MINUTES = 60;
var MAX_LINK_MINUTES = 7 * 24 * 60;
var DEFAULT_WAIT_SECONDS = 45;
var MAX_WAIT_SECONDS = 100;
var DEFAULT_TIMEOUT_MINUTES = 120;
var MAX_TIMEOUT_MINUTES = 240;
var MAX_RUNNING_JOBS = 4;
var JOB_TTL_MS = 2 * 60 * 60 * 1e3;
var PROGRESS_EVERY_MS = 1e4;
var PART_SIZE = 16 * 1024 * 1024;
var TASK_NUM = 4;
var SIMPLE_UPLOAD_MAX = 32 * 1024 * 1024;
var DOWNLOAD_DIR = "obs-downloads";
var TEMP_SUFFIX = ".obs-part";
var SDK_TEMP_SUFFIXES = [".obsnodejssdk.tmp", ".obsnodejssdk.chkpt"];
var FORCE_STOP_MS = 15e3;
var VERIFY_TIMEOUT_MS = 2e4;
function reply(message) {
  let line = JSON.stringify(message);
  if (Buffer.byteLength(line) > MAX_REPLY_BYTES && message.id !== void 0) {
    line = JSON.stringify({
      jsonrpc: "2.0",
      id: message.id,
      result: { __error: { message: "\u7ED3\u679C\u592A\u5927\uFF0C\u65E0\u6CD5\u8FD4\u56DE\u3002\u8BF7\u7F29\u5C0F\u524D\u7F00\u8303\u56F4\u6216\u51CF\u5C11 max_keys\u3002", errorCode: "RESULT_TOO_LARGE" } }
    });
  }
  process.stdout.write(line + "\n");
}
var UserError = class extends Error {
  constructor(message, code) {
    super(message);
    this.userCode = code || "BAD_REQUEST";
  }
};
function secretOf(request, key) {
  const secrets = request && request.cindy && request.cindy.secrets;
  const value = secrets && secrets[key];
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}
function resolveEndpoint(raw) {
  const text = String(raw || "").trim().replace(/\/+$/, "");
  if (!text) {
    throw new UserError("\u8FD8\u6CA1\u6709\u586B\u5199 OBS \u533A\u57DF\u6216\u8BBF\u95EE\u57DF\u540D\uFF1A\u8BF7\u5728\u63D2\u4EF6\u8BBE\u7F6E\u91CC\u586B\u5199\uFF0C\u4F8B\u5982 cn-north-4\u3002", "NOT_CONFIGURED");
  }
  if (/^[a-z]{2}-[a-z]+-\d+$/i.test(text)) return `https://obs.${text.toLowerCase()}.myhuaweicloud.com`;
  if (/^http:\/\//i.test(text)) {
    throw new UserError("\u8BBF\u95EE\u57DF\u540D\u9700\u8981\u7528 https://\uFF0C\u4E0D\u652F\u6301\u4E0D\u52A0\u5BC6\u7684 http \u5730\u5740\u3002", "NOT_CONFIGURED");
  }
  const url = /^https:\/\//i.test(text) ? text : `https://${text}`;
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    parsed = null;
  }
  if (!parsed || parsed.username || parsed.password || parsed.pathname && parsed.pathname !== "/" || parsed.search) {
    throw new UserError("\u8BBF\u95EE\u57DF\u540D\u683C\u5F0F\u4E0D\u5BF9\uFF0C\u53EA\u586B\u57DF\u540D\uFF0C\u4F8B\u5982 obs.cn-north-4.myhuaweicloud.com\u3002", "NOT_CONFIGURED");
  }
  return `https://${parsed.host}`;
}
function readConfig(params) {
  const cfg = params && params.config || {};
  return {
    server: resolveEndpoint(cfg.endpoint),
    defaultBucket: typeof cfg.defaultBucket === "string" ? cfg.defaultBucket.trim() : ""
  };
}
var BUCKET_REGION_TTL_MS = 30 * 60 * 1e3;
var bucketServers = /* @__PURE__ */ new Map();
function cacheKey(cfg, bucket) {
  return `${cfg.server}|${bucket}`;
}
function standardEndpoint(server) {
  const m = /^https:\/\/obs\.([a-z0-9-]+)\.(myhuaweicloud\.(?:com|eu))$/i.exec(server);
  return m ? { region: m[1].toLowerCase(), domain: m[2].toLowerCase() } : null;
}
function serverForRegion(base, region) {
  const r = String(region || "").trim().toLowerCase();
  if (!base || !/^[a-z]{2}-[a-z]+-\d+$/.test(r)) return null;
  return `https://obs.${r}.${base.domain}`;
}
async function lookupBucketServer(request, cfg, bucket, base, agent) {
  const probe = openClient(request, cfg, { bucket, agent });
  try {
    try {
      const r = await call(probe, cfg, "getBucketMetadata", { Bucket: bucket }, `\u6876 ${bucket}`);
      const server = serverForRegion(base, r.Location || r.LocationObs || r.LocationV2);
      return { server: server || cfg.server, sure: true };
    } catch (err) {
      if (!(err instanceof UserError) || err.userCode === "NETWORK" || err.userCode === "TLS_FAILED" || err.userCode === "AUTH_FAILED") throw err;
    }
    try {
      const r = await call(probe, cfg, "listBuckets", {}, "\u5217\u51FA\u6876");
      const now = Date.now();
      let found = null;
      for (const b of r.Buckets || []) {
        const server = serverForRegion(base, b.Location);
        if (!server) continue;
        bucketServers.set(cacheKey(cfg, b.BucketName), { server, at: now });
        if (b.BucketName === bucket) found = server;
      }
      return found ? { server: found, sure: true } : { server: cfg.server, sure: false };
    } catch {
      return { server: cfg.server, sure: false };
    }
  } finally {
    if (!agent) closeClient(probe);
  }
}
async function forBucket(request, cfg, bucket, agent) {
  const base = standardEndpoint(cfg.server);
  if (!bucket || !base) return cfg;
  const k = cacheKey(cfg, bucket);
  const hit = bucketServers.get(k);
  let server = hit && Date.now() - hit.at < BUCKET_REGION_TTL_MS ? hit.server : null;
  if (!server) {
    const r = await lookupBucketServer(request, cfg, bucket, base, agent);
    server = r.server;
    if (r.sure) bucketServers.set(k, { server, at: Date.now() });
  }
  return server === cfg.server ? cfg : { ...cfg, server };
}
var startingKeys = /* @__PURE__ */ new Map();
function markStarting(bucket, key) {
  const tag = `${bucket}
${key}`;
  startingKeys.set(tag, (startingKeys.get(tag) || 0) + 1);
  let done = false;
  return () => {
    if (done) return;
    done = true;
    const n = (startingKeys.get(tag) || 1) - 1;
    if (n > 0) startingKeys.set(tag, n);
    else startingKeys.delete(tag);
  };
}
function pickBucket(params, cfg, required) {
  const raw = params && typeof params.bucket === "string" ? params.bucket.trim() : "";
  const bucket = raw || cfg.defaultBucket;
  if (!bucket && required) {
    throw new UserError("\u6CA1\u6709\u6307\u5B9A\u6876\uFF1A\u8BF7\u4F20 bucket\uFF0C\u6216\u5728\u63D2\u4EF6\u8BBE\u7F6E\u91CC\u586B\u5199\u9ED8\u8BA4\u6876\u3002", "NO_BUCKET");
  }
  if (bucket && !/^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/.test(bucket)) {
    throw new UserError(`\u6876\u540D\u300C${bucket}\u300D\u683C\u5F0F\u4E0D\u5BF9\uFF083\u201363 \u4F4D\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u70B9\u6216\u8FDE\u5B57\u7B26\uFF09\u3002`);
  }
  return bucket;
}
function readKey(params, field) {
  const key = params && typeof params[field] === "string" ? params[field] : "";
  if (!key || key.length > 1024) throw new UserError("\u9700\u8981\u63D0\u4F9B\u5BF9\u8C61\u540D\uFF08key\uFF09\uFF0C\u4F8B\u5982 exports/2026-12/data.csv\u3002");
  if (key.startsWith("/")) throw new UserError("\u5BF9\u8C61\u540D\u4E0D\u8981\u4EE5 / \u5F00\u5934\u3002");
  return key;
}
function newAgent() {
  return new https.Agent({ keepAlive: true, maxSockets: TASK_NUM + 2 });
}
function openClient(request, cfg, opts) {
  const bucket = opts && opts.bucket || "";
  const agent = opts && opts.agent;
  const ak = secretOf(request, AK_SECRET);
  const sk = secretOf(request, SK_SECRET);
  if (!ak || !sk) {
    throw new UserError("\u8FD8\u6CA1\u6709\u4FDD\u5B58 AK/SK\uFF1A\u8BF7\u5728\u63D2\u4EF6\u8BBE\u7F6E\u91CC\u586B\u5199\uFF08\u53EA\u5B58\u8FDB Cindy \u52A0\u5BC6\u4FDD\u9669\u5E93\uFF0C\u4E0D\u4F1A\u51FA\u73B0\u5728\u5BF9\u8BDD\u91CC\uFF09\u3002", "NOT_CONFIGURED");
  }
  return new ObsClient({
    access_key_id: ak,
    secret_access_key: sk,
    server: cfg.server,
    timeout: REQUEST_TIMEOUT_SECONDS,
    max_retry_count: 3,
    signature: "obs",
    is_signature_negotiation: false,
    // 华为云 OBS 用 OBS 签名，省掉每次调用前的协商请求
    ssl_verify: true,
    // SDK 默认不校验证书，必须显式打开
    path_style: bucket.includes("."),
    https_agent: agent || newAgent()
  });
}
function closeClient(client) {
  try {
    const agent = client && client.util && client.util.httpsAgent;
    if (agent && agent.destroy) agent.destroy();
  } catch {
  }
}
function obsFailure(status, code, message, context) {
  const where = context ? `\uFF08${context}\uFF09` : "";
  const c = String(code || "");
  if (c === "NoSuchKey") {
    return new UserError(`OBS \u4E0A\u6CA1\u6709\u8FD9\u4E2A\u6587\u4EF6${where}\u3002\u53EF\u4EE5\u5148\u7528 obs_list \u770B\u4E00\u4E0B\u786E\u5207\u7684\u5BF9\u8C61\u540D\u3002`, "NOT_FOUND");
  }
  if (c === "NoSuchBucket") return new UserError(`\u6876\u4E0D\u5B58\u5728${where}\uFF0C\u6216\u4E0D\u5728\u5F53\u524D\u586B\u5199\u7684\u533A\u57DF\u3002\u8BF7\u68C0\u67E5\u6876\u540D\u548C\u63D2\u4EF6\u8BBE\u7F6E\u91CC\u7684\u533A\u57DF\u3002`, "NO_SUCH_BUCKET");
  if (c === "InvalidAccessKeyId") return new UserError("AK \u65E0\u6548\uFF1A\u8BF7\u5728\u63D2\u4EF6\u8BBE\u7F6E\u91CC\u68C0\u67E5 Access Key ID\u3002", "AUTH_FAILED");
  if (c === "SignatureDoesNotMatch") return new UserError("\u7B7E\u540D\u6821\u9A8C\u5931\u8D25\uFF0C\u901A\u5E38\u662F SK \u586B\u9519\u4E86\uFF1A\u8BF7\u5728\u63D2\u4EF6\u8BBE\u7F6E\u91CC\u91CD\u65B0\u4FDD\u5B58 Secret Access Key\u3002", "AUTH_FAILED");
  if (c === "AccessDenied" || status === 403) {
    return new UserError(`\u6CA1\u6709\u6743\u9650${where}\uFF1A\u8BF7\u5728\u534E\u4E3A\u4E91 IAM \u91CC\u7ED9\u8FD9\u4E2A AK \u5BF9\u5E94\u7684\u7528\u6237\u6388\u4E88\u8BE5\u6876\u7684\u76F8\u5E94\u6743\u9650\uFF08${c || "403"}\uFF09\u3002`, "ACCESS_DENIED");
  }
  if (c === "PreconditionFailed" || status === 412) {
    return new UserError(`\u4E0B\u8F7D\u8FC7\u7A0B\u4E2D OBS \u4E0A\u7684\u6587\u4EF6\u88AB\u6539\u52A8\u4E86${where}\uFF0C\u5DF2\u505C\u6B62\uFF0C\u8BF7\u91CD\u65B0\u4E0B\u8F7D\u3002`, "OBJECT_CHANGED");
  }
  if (c === "PermanentRedirect" || c === "AuthorizationHeaderMalformed" || status === 301) {
    return new UserError(`\u8FD9\u4E2A\u6876\u4E0D\u5728\u63D2\u4EF6\u8BBE\u7F6E\u91CC\u586B\u5199\u7684\u533A\u57DF${where}\uFF0C\u8BF7\u628A\u533A\u57DF\u6539\u6210\u6876\u6240\u5728\u7684\u533A\u57DF\u3002`, "WRONG_REGION");
  }
  if (status === 404) return new UserError(`OBS \u4E0A\u6CA1\u6709\u8FD9\u4E2A\u6587\u4EF6\u6216\u6876${where}\u3002\u53EF\u4EE5\u5148\u7528 obs_list \u770B\u4E00\u4E0B\u786E\u5207\u7684\u540D\u79F0\u3002`, "NOT_FOUND");
  return new UserError(`OBS \u8FD4\u56DE\u9519\u8BEF${where}\uFF1A${status || ""} ${c} ${message || ""}`.trim(), "OBS_ERROR");
}
function networkFailure(err, server) {
  const code = err && err.code;
  const raw = String(err && err.message || err || "\u672A\u77E5\u9519\u8BEF");
  if (code === "ENOTFOUND" || code === "EAI_AGAIN") return new UserError(`\u627E\u4E0D\u5230 OBS \u8BBF\u95EE\u57DF\u540D ${server}\uFF0C\u8BF7\u68C0\u67E5\u63D2\u4EF6\u8BBE\u7F6E\u91CC\u7684\u533A\u57DF\u6216\u8BBF\u95EE\u57DF\u540D\u3002`, "NETWORK");
  if (code === "ECONNREFUSED") return new UserError(`\u8FDE\u4E0D\u4E0A ${server}\uFF08\u8FDE\u63A5\u88AB\u62D2\u7EDD\uFF09\u3002`, "NETWORK");
  if (/certificate|CERT_|self.signed|altnames/i.test(raw) || /CERT|SELF_SIGNED/.test(String(code || ""))) {
    return new UserError(`${server} \u7684 HTTPS \u8BC1\u4E66\u6821\u9A8C\u6CA1\u6709\u901A\u8FC7\uFF0C\u4E3A\u9632\u6B62\u6570\u636E\u88AB\u622A\u83B7\u5DF2\u505C\u6B62\u8FDE\u63A5\u3002\u8BF7\u786E\u8BA4\u8BBF\u95EE\u57DF\u540D\u586B\u5199\u6B63\u786E\uFF0C\u5E76\u68C0\u67E5\u7F51\u7EDC\u662F\u5426\u7ECF\u8FC7\u4E86\u4F1A\u66FF\u6362\u8BC1\u4E66\u7684\u4EE3\u7406\u3002`, "TLS_FAILED");
  }
  if (code === "ETIMEDOUT" || /timeout/i.test(raw)) return new UserError(`\u8FDE\u63A5 ${server} \u8D85\u65F6\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u3002`, "NETWORK");
  return new UserError(`\u8BBF\u95EE OBS \u5931\u8D25\uFF1A${raw}`, "NETWORK");
}
async function call(client, cfg, method, input, context) {
  let result;
  try {
    result = await client[method](input);
  } catch (err) {
    throw networkFailure(err, cfg.server);
  }
  const msg = result && result.CommonMsg || {};
  if (msg.Status >= 300) throw obsFailure(msg.Status, msg.Code, msg.Message, context);
  return result.InterfaceResult || {};
}
function callbackFailure(err, context) {
  const text = String(err || "").split("\n")[0];
  if (/certificate|CERT_|self.signed|altnames/i.test(text)) {
    return new UserError("OBS \u7684 HTTPS \u8BC1\u4E66\u6821\u9A8C\u6CA1\u6709\u901A\u8FC7\uFF0C\u4E3A\u9632\u6B62\u6570\u636E\u88AB\u622A\u83B7\u5DF2\u505C\u6B62\u4F20\u8F93\u3002", "TLS_FAILED");
  }
  const i = text.indexOf(":");
  const code = i > 0 ? text.slice(0, i) : text;
  const message = i > 0 ? text.slice(i + 1) : "";
  if (/ECONN|ETIMEDOUT|ENOTFOUND|socket|timeout|aborted|DownloadFileFailed|UploadFileFailed/i.test(text)) return new UserError(`\u4F20\u8F93\u4E2D\u65AD\uFF1A${text.slice(0, 300)}`, "NETWORK");
  return obsFailure(0, code, message.slice(0, 300), context);
}
function sizeText(bytes) {
  const n = Number(bytes) || 0;
  if (n < 1024) return `${Math.round(n)} B`;
  const units = ["KB", "MB", "GB", "TB"];
  let v = n / 1024;
  let i = 0;
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024;
    i++;
  }
  return `${v.toFixed(v >= 100 ? 0 : 1)} ${units[i]}`;
}
function localTime(value) {
  const d = value ? new Date(value) : null;
  if (!d || Number.isNaN(d.getTime())) return value || void 0;
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}
async function headObject(client, cfg, bucket, key) {
  const r = await call(client, cfg, "getObjectMetadata", { Bucket: bucket, Key: key }, `${bucket}/${key}`);
  return {
    size: Number(r.ContentLength) || 0,
    lastModified: r.LastModified,
    contentType: r.ContentType,
    etag: r.ETag
  };
}
async function objectExists(client, cfg, bucket, key) {
  try {
    return await headObject(client, cfg, bucket, key);
  } catch (err) {
    if (err instanceof UserError && err.userCode === "NOT_FOUND") return null;
    throw err;
  }
}
async function ping(request) {
  const cfg = readConfig(request.params);
  const client = openClient(request, cfg, {});
  try {
    const out = { endpoint: cfg.server };
    if (cfg.defaultBucket) {
      const bcfg = await forBucket(request, cfg, cfg.defaultBucket);
      const bclient = openClient(request, bcfg, { bucket: cfg.defaultBucket });
      try {
        const r = await call(bclient, bcfg, "listObjects", { Bucket: cfg.defaultBucket, MaxKeys: 5 }, `\u6876 ${cfg.defaultBucket}`);
        out.bucket = cfg.defaultBucket;
        if (bcfg.server !== cfg.server) out.bucketEndpoint = bcfg.server;
        out.sample = (r.Contents || []).map((x) => x.Key);
      } finally {
        closeClient(bclient);
      }
    }
    try {
      const r = await call(client, cfg, "listBuckets", {}, "\u5217\u51FA\u6876");
      out.buckets = (r.Buckets || []).map((b) => ({ name: b.BucketName, region: b.Location || void 0 }));
    } catch (err) {
      if (!cfg.defaultBucket) throw err;
      out.bucketsNote = "\u8FD9\u4E2A AK \u6CA1\u6709\u5217\u51FA\u5168\u90E8\u6876\u7684\u6743\u9650\uFF08\u53EA\u6388\u6743\u4E86\u5355\u4E2A\u6876\u65F6\u5C5E\u4E8E\u6B63\u5E38\u60C5\u51B5\uFF09\u3002";
    }
    return out;
  } finally {
    closeClient(client);
  }
}
async function list(request) {
  const p = request.params || {};
  let cfg = readConfig(p);
  const bucket = pickBucket(p, cfg, false);
  cfg = await forBucket(request, cfg, bucket);
  const client = openClient(request, cfg, { bucket });
  try {
    if (!bucket) {
      const r2 = await call(client, cfg, "listBuckets", {}, "\u5217\u51FA\u6876");
      return {
        kind: "buckets",
        buckets: (r2.Buckets || []).map((b) => ({ name: b.BucketName, region: b.Location || void 0, created: localTime(b.CreationDate) })),
        note: "\u6CA1\u6709\u6307\u5B9A\u6876\uFF0C\u5217\u51FA\u4E86\u8FD9\u4E2A AK \u80FD\u770B\u5230\u7684\u5168\u90E8\u6876\u3002\u4F20 bucket \u67E5\u770B\u6876\u91CC\u7684\u6587\u4EF6\uFF0C\u6216\u5728\u63D2\u4EF6\u8BBE\u7F6E\u91CC\u586B\u9ED8\u8BA4\u6876\u3002"
      };
    }
    const prefix = typeof p.prefix === "string" ? p.prefix : "";
    const recursive = p.recursive === true;
    let maxKeys = Number(p.maxKeys);
    if (!Number.isFinite(maxKeys) || maxKeys < 1) maxKeys = DEFAULT_LIST_KEYS;
    maxKeys = Math.min(MAX_LIST_KEYS, Math.floor(maxKeys));
    const input = { Bucket: bucket, Prefix: prefix || void 0, MaxKeys: maxKeys };
    if (!recursive) input.Delimiter = "/";
    if (typeof p.marker === "string" && p.marker) input.Marker = p.marker;
    const r = await call(client, cfg, "listObjects", input, `\u6876 ${bucket}`);
    const objects = (r.Contents || []).filter((x) => !(x.Key === prefix && x.Key.endsWith("/"))).map((x) => ({
      key: x.Key,
      size: Number(x.Size) || 0,
      sizeText: sizeText(x.Size),
      lastModified: localTime(x.LastModified),
      storageClass: x.StorageClass || void 0
    }));
    const folders = (r.CommonPrefixes || []).map((x) => x.Prefix);
    const truncated = String(r.IsTruncated) === "true";
    const result = { kind: "objects", bucket, prefix, folders, objects, truncated };
    if (truncated) {
      result.nextMarker = r.NextMarker || (objects.length ? objects[objects.length - 1].key : void 0);
      result.note = `\u7ED3\u679C\u6CA1\u6709\u5217\u5B8C\uFF0C\u4F20 marker:"${result.nextMarker}" \u7EE7\u7EED\u5217\u4E0B\u4E00\u9875\uFF0C\u6216\u7528\u66F4\u5177\u4F53\u7684 prefix \u7F29\u5C0F\u8303\u56F4\u3002`;
    }
    if (objects.some((x) => x.storageClass === "COLD" || x.storageClass === "DEEP_ARCHIVE")) {
      result.coldNote = "\u5F52\u6863\u5B58\u50A8\uFF08COLD / DEEP_ARCHIVE\uFF09\u7684\u6587\u4EF6\u8981\u5148\u5728 OBS \u63A7\u5236\u53F0\u6062\u590D\u540E\u624D\u80FD\u4E0B\u8F7D\u3002";
    }
    return result;
  } finally {
    closeClient(client);
  }
}
function readLinkMinutes(p) {
  let minutes = Number(p.expiresMinutes);
  if (p.expiresMinutes === void 0 || p.expiresMinutes === null || p.expiresMinutes === "") minutes = DEFAULT_LINK_MINUTES;
  if (!Number.isFinite(minutes) || minutes < 1) throw new UserError(`expires_minutes \u5FC5\u987B\u662F 1\u2013${MAX_LINK_MINUTES} \u4E4B\u95F4\u7684\u5206\u949F\u6570\u3002`);
  return Math.min(MAX_LINK_MINUTES, Math.floor(minutes));
}
async function presign(request) {
  const p = request.params || {};
  let cfg = readConfig(p);
  const bucket = pickBucket(p, cfg, true);
  const key = readKey(p, "key");
  const minutes = readLinkMinutes(p);
  cfg = await forBucket(request, cfg, bucket);
  const client = openClient(request, cfg, { bucket });
  try {
    const meta = await headObject(client, cfg, bucket, key);
    const r = client.createSignedUrlSync({ Method: "GET", Bucket: bucket, Key: key, Expires: minutes * 60 });
    const expiresAt = new Date(Date.now() + minutes * 60 * 1e3);
    return {
      kind: "link",
      url: r.SignedUrl,
      bucket,
      key,
      size: meta.size,
      sizeText: sizeText(meta.size),
      expiresMinutes: minutes,
      expiresAt: localTime(expiresAt),
      note: "\u62FF\u5230\u94FE\u63A5\u7684\u4EBA\u5728\u6709\u6548\u671F\u5185\u90FD\u80FD\u4E0B\u8F7D\u8FD9\u4E2A\u6587\u4EF6\uFF0C\u53EA\u53D1\u7ED9\u9700\u8981\u7684\u4EBA\u3002\u94FE\u63A5\u91CC\u5E26\u6709 AK\uFF08\u8BBF\u95EE\u5BC6\u94A5 ID\uFF0C\u76F8\u5F53\u4E8E\u8D26\u53F7\u540D\uFF0C\u5355\u72EC\u62FF\u5230\u4E0D\u80FD\u8BBF\u95EE\u6570\u636E\uFF09\uFF0C\u4E0D\u542B SK\u3002"
    };
  } finally {
    closeClient(client);
  }
}
function readDeleteKey(p) {
  const key = readKey(p, "key");
  if (key.endsWith("/")) {
    throw new UserError("\u4E0D\u80FD\u76F4\u63A5\u5220\u9664\u6587\u4EF6\u5939\uFF08\u4EE5 / \u7ED3\u5C3E\uFF09\u3002\u8BF7\u6307\u5B9A\u5177\u4F53\u7684\u6587\u4EF6\uFF1B\u8981\u6E05\u7A7A\u6587\u4EF6\u5939\uFF0C\u5148\u7528 obs_list \u5217\u51FA\uFF0C\u518D\u9010\u4E2A\u5220\u9664\u3002");
  }
  if (key.split("/").some((seg) => seg === "." || seg === "..")) {
    throw new UserError("\u5BF9\u8C61\u540D\u91CC\u4E0D\u80FD\u6709 . \u6216 .. \u8FD9\u6837\u7684\u8DEF\u5F84\u6BB5\uFF0C\u8BF7\u7528 obs_list \u5217\u51FA\u7684\u5B8C\u6574\u5BF9\u8C61\u540D\u3002");
  }
  return key;
}
async function remove(request) {
  const p = request.params || {};
  const callId = typeof p.callId === "string" ? p.callId : null;
  let cfg = readConfig(p);
  const bucket = pickBucket(p, cfg, true);
  const key = readDeleteKey(p);
  const busy = runningJobs().find((j) => j.bucket === bucket && j.key === key);
  if (busy || startingKeys.has(`${bucket}
${key}`)) {
    throw new UserError(`\u8FD9\u4E2A\u6587\u4EF6\u6B63\u5728${busy ? verb(busy) + `\uFF08\u4EFB\u52A1 ${busy.id}\uFF09` : "\u51C6\u5907\u4E0A\u4F20\u6216\u4E0B\u8F7D"}\uFF0C\u8BF7\u7B49\u5B83\u7ED3\u675F\u6216\u53D6\u6D88\u540E\u518D\u5220\u9664\u3002`, "OBJECT_BUSY");
  }
  const agent = newAgent();
  let cancelled = false;
  if (callId) pendingStarts.set(callId, () => {
    cancelled = true;
    agent.destroy();
  });
  try {
    cfg = await forBucket(request, cfg, bucket, agent);
    if (cancelled) throw cancelledError();
    const client = openClient(request, cfg, { bucket, agent });
    const meta = await headObject(client, cfg, bucket, key);
    if (cancelled) throw cancelledError();
    await call(client, cfg, "deleteObject", { Bucket: bucket, Key: key }, `${bucket}/${key}`);
    if (await objectExists(client, cfg, bucket, key)) {
      throw new UserError(`OBS \u8FD4\u56DE\u5220\u9664\u6210\u529F\uFF0C\u4F46\u300C${key}\u300D\u4ECD\u7136\u5B58\u5728\uFF0C\u8BF7\u7A0D\u540E\u7528 obs_list \u786E\u8BA4\u3002`, "DELETE_UNCONFIRMED");
    }
    return {
      kind: "deleted",
      bucket,
      key,
      size: meta.size,
      sizeText: sizeText(meta.size),
      lastModified: localTime(meta.lastModified),
      note: "\u5DF2\u5220\u9664\u3002\u6876\u5F00\u542F\u4E86\u591A\u7248\u672C\u63A7\u5236\u65F6\uFF0C\u65E7\u7248\u672C\u4ECD\u4FDD\u7559\u5728 OBS \u4E0A\uFF0C\u53EF\u5728\u63A7\u5236\u53F0\u6062\u590D\uFF1B\u6CA1\u6709\u5F00\u542F\u65F6\u65E0\u6CD5\u6062\u590D\u3002"
    };
  } finally {
    if (callId) pendingStarts.delete(callId);
    agent.destroy();
  }
}
var jobs = /* @__PURE__ */ new Map();
var callIdToJobId = /* @__PURE__ */ new Map();
var pendingStarts = /* @__PURE__ */ new Map();
var activeTempPaths = /* @__PURE__ */ new Set();
var startingCount = 0;
function readWaitSeconds(params) {
  const raw = params && params.waitSeconds;
  if (raw === void 0 || raw === null || raw === "") return DEFAULT_WAIT_SECONDS;
  const v = Number(raw);
  if (!Number.isFinite(v) || v < 0) throw new UserError(`wait_seconds \u5FC5\u987B\u662F 0\u2013${MAX_WAIT_SECONDS} \u4E4B\u95F4\u7684\u6570\u5B57\u3002`);
  return Math.min(MAX_WAIT_SECONDS, Math.floor(v));
}
function readTimeoutMinutes(params) {
  const raw = params && params.timeoutMinutes;
  if (raw === void 0 || raw === null || raw === "") return DEFAULT_TIMEOUT_MINUTES;
  const v = Number(raw);
  if (!Number.isFinite(v) || v < 1) throw new UserError(`timeout_minutes \u5FC5\u987B\u662F 1\u2013${MAX_TIMEOUT_MINUTES} \u4E4B\u95F4\u7684\u6574\u6570\u3002`);
  return Math.min(MAX_TIMEOUT_MINUTES, Math.floor(v));
}
function pruneJobs() {
  const now = Date.now();
  for (const [id, job] of jobs) {
    if (job.status !== "running" && job.finishedAt && now - job.finishedAt > JOB_TTL_MS) {
      jobs.delete(id);
      if (job.callId && callIdToJobId.get(job.callId) === id) callIdToJobId.delete(job.callId);
    }
  }
}
function runningJobs() {
  return Array.from(jobs.values()).filter((j) => j.status === "running");
}
function reserveSlot() {
  if (runningJobs().length + startingCount >= MAX_RUNNING_JOBS) {
    throw new UserError(`\u5DF2\u6709 ${MAX_RUNNING_JOBS} \u4E2A\u4F20\u8F93\u4EFB\u52A1\u5728\u8FDB\u884C\uFF0C\u8BF7\u5148\u7528 obs_job_status \u7B49\u5F85\u5B8C\u6210\u6216\u53D6\u6D88\u3002`, "TOO_MANY_JOBS");
  }
  startingCount++;
  let released = false;
  return () => {
    if (!released) {
      released = true;
      startingCount--;
    }
  };
}
function wakeWaiters(job) {
  const list2 = Array.from(job.waiters);
  job.waiters.clear();
  for (const fn of list2) {
    try {
      fn();
    } catch {
    }
  }
}
function waitJob(job, waitMs, callId) {
  if (job.status !== "running" || waitMs <= 0) return Promise.resolve();
  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      job.waiters.delete(finish);
      if (callId) job.progressCallIds.delete(callId);
      resolve();
    };
    const timer = setTimeout(finish, waitMs);
    job.waiters.add(finish);
    if (callId) job.progressCallIds.add(callId);
  });
}
function sendProgress(callId, job) {
  reply({
    jsonrpc: "2.0",
    method: "job/progress",
    params: { callId, kind: job.kind, done: job.doneBytes, total: job.totalBytes }
  });
}
function progressFields(job) {
  const endAt = job.finishedAt || Date.now();
  const elapsedSeconds = Math.max(0, Math.round((endAt - job.startedAt) / 1e3));
  const percent = job.totalBytes > 0 ? Math.min(100, Math.floor(job.doneBytes / job.totalBytes * 100)) : void 0;
  const speed = elapsedSeconds > 0 ? job.doneBytes / elapsedSeconds : 0;
  return {
    transferred: sizeText(job.doneBytes),
    total: sizeText(job.totalBytes),
    percent,
    speed: speed ? `${sizeText(speed)}/s` : void 0,
    elapsedSeconds
  };
}
function verb(job) {
  return job.kind === "download" ? "\u4E0B\u8F7D" : "\u4E0A\u4F20";
}
function runningPayload(job) {
  return {
    kind: `${job.kind}_running`,
    job_id: job.id,
    status: "running",
    bucket: job.bucket,
    key: job.key,
    ...progressFields(job),
    note: `${verb(job)}\u4ECD\u5728\u540E\u53F0\u8FDB\u884C\uFF0C\u4E0D\u4F1A\u56E0\u5DE5\u5177\u8D85\u65F6\u4E2D\u65AD\u3002\u8BF7\u8C03\u7528 obs_job_status(job_id="${job.id}") \u7EE7\u7EED\u7B49\u5F85\u7ED3\u679C\u6216\u67E5\u770B\u8FDB\u5EA6\uFF0C\u4F20 action:"cancel" \u53EF\u53D6\u6D88\u3002`
  };
}
function cancellingPayload(job) {
  return {
    kind: `${job.kind}_cancelling`,
    job_id: job.id,
    status: "cancelling",
    bucket: job.bucket,
    key: job.key,
    ...progressFields(job),
    note: `\u5DF2\u53D1\u51FA\u53D6\u6D88\uFF0C${verb(job)}\u6B63\u5728\u505C\u6B62\uFF0C\u8FD8\u6CA1\u6709\u786E\u8BA4\u6700\u7EC8\u7ED3\u679C\u3002\u8BF7\u7A0D\u540E\u8C03\u7528 obs_job_status(job_id="${job.id}") \u67E5\u770B\u662F\u5426\u5DF2\u53D6\u6D88\u3002`
  };
}
function cancelledPayload(job) {
  return {
    kind: `${job.kind}_cancelled`,
    job_id: job.id,
    status: "cancelled",
    bucket: job.bucket,
    key: job.key,
    ...progressFields(job),
    note: job.kind === "download" ? "\u4E0B\u8F7D\u5DF2\u53D6\u6D88\uFF0C\u6CA1\u6709\u7559\u4E0B\u6587\u4EF6\u3002" : job.verifyFailed ? "\u4E0A\u4F20\u5DF2\u53D6\u6D88\uFF0C\u4F46\u6CA1\u80FD\u8FDE\u4E0A OBS \u6838\u5BF9\u6700\u7EC8\u7ED3\u679C\uFF0C\u8BF7\u7A0D\u540E\u7528 obs_list \u786E\u8BA4 OBS \u4E0A\u8FD9\u4E2A\u6587\u4EF6\u7684\u72B6\u6001\u3002" : "\u4E0A\u4F20\u5DF2\u53D6\u6D88\uFF0C\u5DF2\u6838\u5BF9 OBS\uFF1A\u8FD9\u6B21\u4E0A\u4F20\u6CA1\u6709\u751F\u6548" + (job.hadExisting ? "\uFF0C\u539F\u6765\u7684\u540C\u540D\u6587\u4EF6\u4FDD\u6301\u4E0D\u53D8\u3002" : "\uFF0COBS \u4E0A\u6CA1\u6709\u8FD9\u4E2A\u6587\u4EF6\u3002")
  };
}
function jobSummary(job) {
  return {
    job_id: job.id,
    kind: job.kind,
    status: job.status === "running" && job.stopReason ? "cancelling" : job.status,
    bucket: job.bucket,
    key: job.key,
    ...progressFields(job),
    file: job.result ? job.result.file : void 0,
    error: job.error ? job.error.message : void 0
  };
}
function stopJob(job, reason) {
  if (job.status !== "running" || job.stopReason) return;
  job.stopReason = reason;
  try {
    if (job.abort) job.abort();
  } catch {
  }
  job.forceTimer = setTimeout(() => job.forceStop(), FORCE_STOP_MS);
}
function finishedResult(job) {
  job.delivered = true;
  return job.result;
}
async function startJob(kind, info, opts, run) {
  const job = {
    id: `${kind === "download" ? "dl" : "up"}_${nodeCrypto.randomBytes(6).toString("hex")}`,
    kind,
    callId: opts.callId,
    bucket: info.bucket,
    key: info.key,
    hadExisting: Boolean(info.hadExisting),
    status: "running",
    startedAt: Date.now(),
    finishedAt: null,
    doneBytes: 0,
    totalBytes: info.size || 0,
    waiters: /* @__PURE__ */ new Set(),
    progressCallIds: /* @__PURE__ */ new Set(),
    abort: null,
    // 停止传输（由 run 设置）
    afterStop: null,
    // 停止后核对实际结果，传输其实已完成时返回结果（由 run 设置）
    cleanup: null,
    // 任务结束时的清理（由 run 设置）
    stopReason: null,
    forceStop: null,
    forceTimer: null,
    result: null,
    error: null,
    delivered: false
  };
  jobs.set(job.id, job);
  if (opts.callId) callIdToJobId.set(opts.callId, job.id);
  const forced = new Promise((_, reject) => {
    job.forceStop = () => reject(new UserError("\u4F20\u8F93\u6CA1\u6709\u53CA\u65F6\u505C\u4E0B\uFF0C\u5DF2\u5F3A\u5236\u7ED3\u675F\u3002", "STOPPED"));
  });
  forced.catch(() => {
  });
  const ticker = setInterval(() => {
    for (const cid of job.progressCallIds) sendProgress(cid, job);
  }, PROGRESS_EVERY_MS);
  const hardTimer = setTimeout(() => stopJob(job, "timeout"), opts.timeoutMinutes * 60 * 1e3);
  (async () => {
    try {
      const runP = Promise.resolve().then(() => run(job));
      runP.catch(() => {
      });
      const result = await Promise.race([runP, forced]);
      if (job.stopReason) result.note = `\u53D6\u6D88\u8BF7\u6C42\u5230\u8FBE\u65F6\u5DF2\u7ECF\u5B8C\u6210\u3002${result.note || ""}`;
      job.result = result;
      job.status = "completed";
    } catch (err) {
      let rescued = null;
      if (job.stopReason && job.afterStop) {
        try {
          rescued = await Promise.race([
            job.afterStop(),
            new Promise((_, reject) => setTimeout(() => reject(new Error("verify timeout")), VERIFY_TIMEOUT_MS))
          ]);
        } catch {
          rescued = null;
          job.verifyFailed = true;
        }
      }
      if (rescued) {
        job.result = rescued;
        job.status = "completed";
      } else if (job.stopReason === "timeout") {
        job.status = "failed";
        job.error = new UserError(`\u4F20\u8F93\u8D85\u8FC7 ${opts.timeoutMinutes} \u5206\u949F\u4E0A\u9650\uFF0C\u5DF2\u505C\u6B62\u3002\u53EF\u4EE5\u8C03\u5927 timeout_minutes\uFF08\u6700\u9AD8 ${MAX_TIMEOUT_MINUTES} \u5206\u949F\uFF09\u540E\u91CD\u8BD5\u3002`, "TIMEOUT");
      } else if (job.stopReason === "cancel") {
        job.status = "cancelled";
      } else {
        job.status = "failed";
        job.error = err instanceof UserError ? err : new UserError("\u4F20\u8F93\u5931\u8D25\uFF1A" + String(err && err.message || err).split("\n")[0], "TRANSFER_FAILED");
      }
    } finally {
      clearInterval(ticker);
      clearTimeout(hardTimer);
      clearTimeout(job.forceTimer);
      if (job.cleanup) {
        try {
          job.cleanup();
        } catch {
        }
      }
      job.finishedAt = Date.now();
      wakeWaiters(job);
    }
  })();
  await waitJob(job, opts.waitSeconds * 1e3, opts.callId);
  if (job.status === "completed") return finishedResult(job);
  if (job.status === "failed") throw job.error;
  if (job.status === "cancelled") return cancelledPayload(job);
  return job.stopReason ? cancellingPayload(job) : runningPayload(job);
}
async function jobStatus(request) {
  pruneJobs();
  const p = request.params || {};
  const action = !p.action ? "status" : String(p.action);
  if (action !== "status" && action !== "cancel") throw new UserError("action \u53EA\u80FD\u662F status \u6216 cancel\u3002");
  const waitSeconds = readWaitSeconds(p);
  const jobId = typeof p.jobId === "string" ? p.jobId.trim() : "";
  if (!jobId) {
    if (action === "cancel") throw new UserError("\u53D6\u6D88\u9700\u8981\u63D0\u4F9B job_id\u3002");
    const list2 = Array.from(jobs.values()).sort((a, b) => b.startedAt - a.startedAt).map(jobSummary);
    return { kind: "jobs", runningCount: list2.filter((j) => j.status === "running" || j.status === "cancelling").length, jobs: list2 };
  }
  const job = jobs.get(jobId);
  if (!job) throw new UserError(`\u6CA1\u6709\u627E\u5230\u7F16\u53F7\u4E3A ${jobId} \u7684\u4EFB\u52A1\uFF08\u53EF\u80FD\u5DF2\u8D85\u8FC7\u4FDD\u7559\u65F6\u95F4\uFF0C\u6216\u63D2\u4EF6\u8FDB\u7A0B\u5DF2\u91CD\u542F\uFF09\u3002`, "JOB_NOT_FOUND");
  const callId = typeof p.callId === "string" ? p.callId : null;
  if (action === "cancel") {
    stopJob(job, "cancel");
    await waitJob(job, FORCE_STOP_MS + 1e4, callId);
  } else if (job.status === "running") {
    await waitJob(job, waitSeconds * 1e3, callId);
  }
  if (job.status === "completed") return finishedResult(job);
  if (job.status === "failed") throw job.error;
  if (job.status === "cancelled") return cancelledPayload(job);
  return job.stopReason ? cancellingPayload(job) : runningPayload(job);
}
async function jobCancel(request) {
  const id = request.params && request.params.callId;
  const pending = id ? pendingStarts.get(id) : null;
  if (pending) {
    pending();
    return { cancelled: true };
  }
  const jobId = id ? callIdToJobId.get(id) : null;
  const job = jobId ? jobs.get(jobId) : null;
  if (!job) return { cancelled: false };
  if (job.status === "running") {
    stopJob(job, "cancel");
    return { cancelled: true };
  }
  if (job.status === "completed" && !job.delivered && job.kind === "download" && job.result && job.result.absolutePath) {
    try {
      fs.unlinkSync(job.result.absolutePath);
    } catch {
    }
    job.status = "cancelled";
    job.result = null;
    return { cancelled: true, removed: true };
  }
  return { cancelled: false };
}
function truncateBytes(text, maxBytes) {
  let out = "";
  let bytes = 0;
  for (const ch of text) {
    const n = Buffer.byteLength(ch);
    if (bytes + n > maxBytes) break;
    out += ch;
    bytes += n;
  }
  return out;
}
function safeFileName(name) {
  const raw = String(name || "").trim();
  const ext = path.extname(raw).slice(0, 16);
  let base = (ext ? raw.slice(0, -ext.length) : raw).replace(/[^\p{L}\p{N}_.-]+/gu, "_").replace(/^[._-]+/, "");
  base = truncateBytes(base, 120);
  const cleanExt = ext.replace(/[^A-Za-z0-9.]/g, "");
  if (!base) base = "obs-file";
  return { base, ext: cleanExt };
}
function checkWorkdir(workdir, action) {
  if (typeof workdir !== "string" || !path.isAbsolute(workdir)) {
    throw new UserError(`\u62FF\u4E0D\u5230\u5F53\u524D\u4EFB\u52A1\u7684\u5DE5\u4F5C\u76EE\u5F55\uFF0C\u65E0\u6CD5${action}\u3002`, "NO_WORKDIR");
  }
}
function ensureDownloadDir(workdir) {
  const dir = path.join(workdir, DOWNLOAD_DIR);
  try {
    fs.mkdirSync(dir, { mode: 448 });
  } catch (err) {
    if (err.code !== "EEXIST") throw err;
  }
  const st = fs.lstatSync(dir);
  if (st.isSymbolicLink() || !st.isDirectory()) {
    throw new UserError(`\u5DE5\u4F5C\u76EE\u5F55\u91CC\u7684 ${DOWNLOAD_DIR} \u4E0D\u662F\u666E\u901A\u6587\u4EF6\u5939\uFF08\u53EF\u80FD\u662F\u6307\u5411\u522B\u5904\u7684\u94FE\u63A5\uFF09\uFF0C\u4E3A\u907F\u514D\u628A\u6587\u4EF6\u5199\u5230\u522B\u7684\u4F4D\u7F6E\uFF0C\u5DF2\u505C\u6B62\u4E0B\u8F7D\u3002`, "DOWNLOAD_DIR_INVALID");
  }
  try {
    fs.writeFileSync(path.join(dir, ".gitignore"), "# \u4ECE OBS \u4E0B\u8F7D\u7684\u6587\u4EF6\u53EF\u80FD\u542B\u654F\u611F\u6570\u636E\uFF0C\u4E0D\u8981\u63D0\u4EA4\u5230\u4EE3\u7801\u4ED3\u5E93\n*\n", { flag: "wx" });
  } catch {
  }
  cleanStaleTemps(dir);
  return dir;
}
function cleanStaleTemps(dir) {
  try {
    const cutoff = Date.now() - 60 * 60 * 1e3;
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith(TEMP_SUFFIX) && !SDK_TEMP_SUFFIXES.some((s) => f.endsWith(TEMP_SUFFIX + s))) continue;
      const full = path.join(dir, f);
      if (activeTempPaths.has(full)) continue;
      const st = fs.lstatSync(full);
      if (st.isFile() && st.mtimeMs < cutoff) fs.unlinkSync(full);
    }
  } catch {
  }
}
function claimTemp(dir, name) {
  for (let i = 0; i < 1e3; i++) {
    const tmp = path.join(dir, `.${name}.${nodeCrypto.randomBytes(4).toString("hex")}${TEMP_SUFFIX}`);
    try {
      fs.closeSync(fs.openSync(tmp, "wx", 384));
      activeTempPaths.add(tmp);
      return tmp;
    } catch (err) {
      if (err.code !== "EEXIST") throw err;
    }
  }
  throw new UserError("\u65E0\u6CD5\u521B\u5EFA\u4E34\u65F6\u6587\u4EF6\u3002");
}
function removeTemp(tmp) {
  for (const f of [tmp, ...SDK_TEMP_SUFFIXES.map((s) => tmp + s)]) {
    try {
      fs.unlinkSync(f);
    } catch {
    }
    activeTempPaths.delete(f);
  }
}
function finalizeDownload(dir, base, ext, tmp) {
  try {
    for (let i = 0; i < 1e3; i++) {
      const name = i === 0 ? `${base}${ext}` : `${base}-${i}${ext}`;
      const full = path.join(dir, name);
      try {
        try {
          fs.linkSync(tmp, full);
        } catch (err) {
          if (err.code === "EEXIST") throw err;
          fs.copyFileSync(tmp, full, fs.constants.COPYFILE_EXCL);
        }
        fs.chmodSync(full, 384);
        return { name, full };
      } catch (err) {
        if (err.code !== "EEXIST") throw err;
      }
    }
    throw new UserError("\u4E0B\u8F7D\u76EE\u5F55\u91CC\u540C\u540D\u6587\u4EF6\u592A\u591A\uFF0C\u8BF7\u6362\u4E00\u4E2A\u6587\u4EF6\u540D\u3002");
  } finally {
    removeTemp(tmp);
  }
}
function cancelledError() {
  return new UserError("\u5DF2\u53D6\u6D88", "CANCELLED");
}
async function download(request) {
  const p = request.params || {};
  const callId = typeof p.callId === "string" ? p.callId : null;
  let cfg = readConfig(p);
  const bucket = pickBucket(p, cfg, true);
  const key = readKey(p, "key");
  if (key.endsWith("/")) throw new UserError("\u8FD9\u662F\u4E00\u4E2A\u6587\u4EF6\u5939\uFF08\u4EE5 / \u7ED3\u5C3E\uFF09\uFF0C\u8BF7\u6307\u5B9A\u5177\u4F53\u7684\u6587\u4EF6\uFF1B\u53EF\u4EE5\u5148\u7528 obs_list \u5217\u51FA\u91CC\u9762\u7684\u6587\u4EF6\u3002");
  const opts = { waitSeconds: readWaitSeconds(p), timeoutMinutes: readTimeoutMinutes(p), callId };
  checkWorkdir(p.workdir, "\u4FDD\u5B58\u4E0B\u8F7D\u6587\u4EF6");
  const release = reserveSlot();
  const agent = newAgent();
  let handedOff = false;
  let cancelled = false;
  const unmark = markStarting(bucket, key);
  if (callId) pendingStarts.set(callId, () => {
    cancelled = true;
    agent.destroy();
  });
  try {
    cfg = await forBucket(request, cfg, bucket, agent);
    if (cancelled) throw cancelledError();
    const client = openClient(request, cfg, { bucket, agent });
    const meta = await headObject(client, cfg, bucket, key);
    if (cancelled) throw cancelledError();
    const dir = ensureDownloadDir(p.workdir);
    const { base, ext } = safeFileName(p.fileName || path.posix.basename(key));
    const tmp = claimTemp(dir, base + ext);
    for (const s of SDK_TEMP_SUFFIXES) activeTempPaths.add(tmp + s);
    handedOff = true;
    if (callId) pendingStarts.delete(callId);
    release();
    unmark();
    return await startJob("download", { bucket, key, size: meta.size }, opts, async (job) => {
      job.cleanup = () => {
        removeTemp(tmp);
        agent.destroy();
      };
      if (meta.size > 0) {
        await new Promise((resolve, reject) => {
          let hook = null;
          let halted = false;
          let settled = false;
          const halt = () => {
            if (halted) return;
            halted = true;
            agent.destroy();
            if (hook) hook.cancel();
          };
          job.abort = halt;
          client.downloadFile({
            Bucket: bucket,
            Key: key,
            DownloadFile: tmp,
            PartSize: PART_SIZE,
            TaskNum: TASK_NUM,
            EnableCheckpoint: false,
            // SDK 会把请求头里的引号转成 %22，带引号的 ETag 永远匹配不上，所以去掉引号再传。
            IfMatch: String(meta.etag || "").replace(/"/g, "") || void 0,
            ProgressCallback: (done, total) => {
              job.doneBytes = done;
              if (total) job.totalBytes = total;
            },
            ResumeCallback: (h) => {
              hook = h;
              if (halted || job.stopReason) {
                halted = true;
                agent.destroy();
                h.cancel();
              }
            }
          }, (err) => {
            if (settled) return;
            settled = true;
            if (!err) {
              resolve();
              return;
            }
            halt();
            reject(job.stopReason ? cancelledError() : callbackFailure(err, `${bucket}/${key}`));
          });
        });
      }
      if (job.stopReason) throw cancelledError();
      if (meta.size > 0) {
        const after = await headObject(client, cfg, bucket, key);
        if (!sameObject(after, meta)) {
          throw new UserError(`\u4E0B\u8F7D\u8FC7\u7A0B\u4E2D OBS \u4E0A\u7684\u6587\u4EF6\u88AB\u6539\u52A8\u4E86\uFF08${bucket}/${key}\uFF09\uFF0C\u5DF2\u4E22\u5F03\u8FD9\u6B21\u4E0B\u8F7D\uFF0C\u8BF7\u91CD\u65B0\u4E0B\u8F7D\u3002`, "OBJECT_CHANGED");
        }
        if (job.stopReason) throw cancelledError();
      }
      const st = fs.statSync(tmp);
      job.doneBytes = st.size;
      const saved = finalizeDownload(dir, base, ext, tmp);
      const rel = path.relative(p.workdir, saved.full).split(path.sep).join("/");
      return {
        kind: "download",
        job_id: job.id,
        bucket,
        key,
        file: rel,
        absolutePath: saved.full,
        size: st.size,
        sizeText: sizeText(st.size),
        lastModified: localTime(meta.lastModified),
        elapsedSeconds: Math.max(0, Math.round((Date.now() - job.startedAt) / 1e3)),
        note: `\u5DF2\u4FDD\u5B58\u5230\u5DE5\u4F5C\u76EE\u5F55\u7684 ${DOWNLOAD_DIR}/\uFF08\u8FD9\u4E2A\u6587\u4EF6\u5939\u4E0D\u4F1A\u88AB\u63D0\u4EA4\u5230 git\uFF09\u3002\u6587\u4EF6\u53EF\u80FD\u542B\u654F\u611F\u6570\u636E\uFF0C\u7528\u5B8C\u63D0\u9192\u7528\u6237\u5220\u9664\u3002`
      };
    });
  } finally {
    if (callId) pendingStarts.delete(callId);
    release();
    unmark();
    if (!handedOff) agent.destroy();
  }
}
function resolveLocalFile(workdir, raw) {
  checkWorkdir(workdir, "\u8BFB\u53D6\u8981\u4E0A\u4F20\u7684\u6587\u4EF6");
  const input = typeof raw === "string" ? raw.trim() : "";
  if (!input) throw new UserError("\u9700\u8981\u63D0\u4F9B\u8981\u4E0A\u4F20\u7684\u672C\u5730\u6587\u4EF6\u8DEF\u5F84\uFF08path\uFF09\uFF0C\u76F8\u5BF9\u5F53\u524D\u4EFB\u52A1\u7684\u5DE5\u4F5C\u76EE\u5F55\u3002");
  const root = fs.realpathSync(workdir);
  let full;
  try {
    full = fs.realpathSync(path.isAbsolute(input) ? input : path.join(root, input));
  } catch {
    throw new UserError(`\u627E\u4E0D\u5230\u6587\u4EF6\u300C${input}\u300D\u3002\u8DEF\u5F84\u76F8\u5BF9\u5F53\u524D\u4EFB\u52A1\u7684\u5DE5\u4F5C\u76EE\u5F55\u3002`, "LOCAL_NOT_FOUND");
  }
  const rel = path.relative(root, full);
  if (!rel || rel === ".." || rel.startsWith(".." + path.sep) || path.isAbsolute(rel)) {
    throw new UserError("\u53EA\u80FD\u4E0A\u4F20\u5F53\u524D\u4EFB\u52A1\u5DE5\u4F5C\u76EE\u5F55\u91CC\u7684\u6587\u4EF6\u3002\u5176\u5B83\u4F4D\u7F6E\u7684\u6587\u4EF6\u8BF7\u5148\u590D\u5236\u5230\u5DE5\u4F5C\u76EE\u5F55\u3002", "OUTSIDE_WORKDIR");
  }
  const st = fs.statSync(full);
  if (!st.isFile()) throw new UserError(`\u300C${input}\u300D\u4E0D\u662F\u6587\u4EF6\uFF08\u4E0D\u80FD\u76F4\u63A5\u4E0A\u4F20\u6587\u4EF6\u5939\uFF0C\u8BF7\u9010\u4E2A\u4E0A\u4F20\u6216\u5148\u6253\u5305\uFF09\u3002`);
  return { full, rel: rel.split(path.sep).join("/"), name: path.basename(input), size: st.size, mtimeMs: st.mtimeMs, ctimeMs: st.ctimeMs, ino: st.ino, dev: st.dev };
}
function uploadKey(local, raw) {
  let key = typeof raw === "string" ? raw.trim() : "";
  if (!key) key = local.name;
  else if (key.endsWith("/")) key += local.name;
  readKey({ key }, "key");
  return key;
}
function fileIdentity(local) {
  return { rel: local.rel, size: local.size, mtimeMs: local.mtimeMs, ctimeMs: local.ctimeMs, ino: local.ino, dev: local.dev };
}
function sameIdentity(a, b) {
  return ["rel", "size", "mtimeMs", "ctimeMs", "ino", "dev"].every((k) => a[k] === b[k]);
}
function checkExpected(local, key, expect) {
  if (!expect) return;
  const same = sameIdentity(fileIdentity(local), expect) && expect.key === key;
  if (!same) {
    throw new UserError("\u8981\u4E0A\u4F20\u7684\u6587\u4EF6\u5728\u4F60\u786E\u8BA4\u4E4B\u540E\u88AB\u6539\u52A8\u3001\u66FF\u6362\u6216\u6539\u540D\u4E86\uFF0C\u4E3A\u5B89\u5168\u8D77\u89C1\u6CA1\u6709\u4E0A\u4F20\u3002\u8BF7\u91CD\u65B0\u53D1\u8D77\u4E0A\u4F20\uFF0C\u5E76\u5728\u65B0\u7684\u786E\u8BA4\u5361\u4E0A\u6838\u5BF9\u3002", "FILE_CHANGED");
  }
}
function sameObject(a, b) {
  return a && b && a.etag === b.etag && String(a.lastModified) === String(b.lastModified) && a.size === b.size;
}
async function upload(request) {
  const p = request.params || {};
  const callId = typeof p.callId === "string" ? p.callId : null;
  let cfg = readConfig(p);
  const bucket = pickBucket(p, cfg, true);
  const opts = { waitSeconds: readWaitSeconds(p), timeoutMinutes: readTimeoutMinutes(p), callId };
  const local = resolveLocalFile(p.workdir, p.path);
  const key = uploadKey(local, p.key);
  checkExpected(local, key, p.expect);
  const ctx = `${bucket}/${key}`;
  const release = reserveSlot();
  const agent = newAgent();
  let handedOff = false;
  let cancelled = false;
  const unmark = markStarting(bucket, key);
  if (callId) pendingStarts.set(callId, () => {
    cancelled = true;
    agent.destroy();
  });
  try {
    cfg = await forBucket(request, cfg, bucket, agent);
    if (cancelled) throw cancelledError();
    const client = openClient(request, cfg, { bucket, agent });
    const existing = await objectExists(client, cfg, bucket, key);
    if (existing && p.overwrite !== true) {
      throw new UserError(`OBS \u4E0A\u5DF2\u7ECF\u6709\u300C${key}\u300D\uFF08${sizeText(existing.size)}\uFF0C${localTime(existing.lastModified)}\uFF09\u3002\u786E\u8BA4\u8981\u8986\u76D6\u65F6\u4F20 overwrite:true\uFF0C\u6216\u6362\u4E00\u4E2A\u5BF9\u8C61\u540D\u3002`, "OBJECT_EXISTS");
    }
    if (cancelled) throw cancelledError();
    handedOff = true;
    if (callId) pendingStarts.delete(callId);
    release();
    unmark();
    const changedDuring = () => {
      if (!p.expect) return false;
      try {
        const st = fs.statSync(local.full);
        return !sameIdentity(fileIdentity({ ...local, size: st.size, mtimeMs: st.mtimeMs, ctimeMs: st.ctimeMs, ino: st.ino, dev: st.dev }), p.expect);
      } catch {
        return true;
      }
    };
    const doneResult = (job, extraNote) => {
      const changed = changedDuring();
      return {
        kind: "upload",
        ...changed ? { fileChangedDuringUpload: true } : {},
        job_id: job.id,
        bucket,
        key,
        localFile: local.rel,
        size: local.size,
        sizeText: sizeText(local.size),
        overwritten: existing ? true : void 0,
        elapsedSeconds: Math.max(0, Math.round((Date.now() - job.startedAt) / 1e3)),
        note: (changed ? "\u6CE8\u610F\uFF1A\u672C\u5730\u6587\u4EF6\u5728\u4E0A\u4F20\u8FC7\u7A0B\u4E2D\u88AB\u6539\u52A8\u8FC7\uFF0COBS \u4E0A\u7684\u5185\u5BB9\u53EF\u80FD\u548C\u7528\u6237\u786E\u8BA4\u65F6\u7684\u7248\u672C\u4E0D\u4E00\u81F4\uFF0C\u8BF7\u544A\u8BC9\u7528\u6237\u3002" : "") + (extraNote || "") + "\u5DF2\u4E0A\u4F20\u3002\u9700\u8981\u5206\u4EAB\u7ED9\u522B\u4EBA\u65F6\u53EF\u4EE5\u7528 obs_link \u751F\u6210\u9650\u65F6\u4E0B\u8F7D\u94FE\u63A5\u3002"
      };
    };
    return await startJob("upload", { bucket, key, size: local.size, hadExisting: Boolean(existing) }, opts, async (job) => {
      job.cleanup = () => agent.destroy();
      job.afterStop = async () => {
        const vAgent = newAgent();
        try {
          const vClient = openClient(request, cfg, { bucket, agent: vAgent });
          const now = await objectExists(vClient, cfg, bucket, key);
          if (now && now.size === local.size && !sameObject(now, existing)) {
            job.doneBytes = local.size;
            return doneResult(job, "\u53D6\u6D88\u8BF7\u6C42\u5230\u8FBE\u65F6\u4E0A\u4F20\u5DF2\u7ECF\u5B8C\u6210\uFF0C\u6587\u4EF6\u5DF2\u5728 OBS \u4E0A\u3002");
          }
          if (job.abortUncertain) throw new Error("abort unconfirmed");
          return null;
        } finally {
          vAgent.destroy();
        }
      };
      if (local.size <= SIMPLE_UPLOAD_MAX) {
        job.abort = () => agent.destroy();
        try {
          await call(client, cfg, "putObject", {
            Bucket: bucket,
            Key: key,
            SourceFile: local.full,
            ProgressCallback: (done) => {
              job.doneBytes = done;
            }
          }, ctx);
        } catch (err) {
          throw job.stopReason ? cancelledError() : err;
        }
      } else {
        await new Promise((resolve, reject) => {
          let hook = null;
          let aborting = null;
          let onAbortDone = null;
          let settled = false;
          const abortUpload = () => {
            if (aborting) return aborting;
            if (!hook) return Promise.resolve();
            aborting = new Promise((done) => {
              let finished = false;
              const finish = (timedOut) => {
                if (finished) return;
                finished = true;
                clearTimeout(timer);
                if (timedOut) job.abortUncertain = true;
                agent.destroy();
                done();
              };
              const timer = setTimeout(() => finish(true), FORCE_STOP_MS - 2e3);
              onAbortDone = () => finish(false);
            });
            hook.abort();
            return aborting;
          };
          job.abort = () => {
            abortUpload();
          };
          client.uploadFile({
            Bucket: bucket,
            Key: key,
            UploadFile: local.full,
            PartSize: PART_SIZE,
            TaskNum: TASK_NUM,
            EnableCheckpoint: false,
            ProgressCallback: (done) => {
              job.doneBytes = done;
            },
            ResumeCallback: (h) => {
              hook = h;
              if (job.stopReason) abortUpload();
            }
          }, (err) => {
            if (onAbortDone) onAbortDone();
            if (settled) return;
            settled = true;
            if (!err) {
              resolve();
              return;
            }
            if (job.stopReason) {
              reject(cancelledError());
              return;
            }
            const failure = callbackFailure(err, ctx);
            abortUpload().then(() => reject(failure), () => reject(failure));
          });
        });
      }
      job.doneBytes = local.size;
      return doneResult(job, "");
    });
  } finally {
    if (callId) pendingStarts.delete(callId);
    release();
    unmark();
    if (!handedOff) agent.destroy();
  }
}
var shuttingDown = false;
async function shutdown() {
  if (shuttingDown) return;
  shuttingDown = true;
  const running = runningJobs();
  for (const job of running) stopJob(job, "cancel");
  await Promise.race([
    Promise.all([...running.map((job) => waitJob(job, 3e3, null)), ...Array.from(inflight)]),
    new Promise((resolve) => setTimeout(resolve, 3e3))
  ]);
  for (const tmp of activeTempPaths) {
    try {
      fs.unlinkSync(tmp);
    } catch {
    }
  }
  process.exit(0);
}
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
process.on("uncaughtException", (err) => {
  try {
    process.stderr.write("[huawei-obs] uncaught: " + String(err && err.stack || err).split("\n").slice(0, 3).join(" | ") + "\n");
  } catch {
  }
});
async function prepare(request) {
  const p = request.params || {};
  const cfg = readConfig(p);
  const bucket = pickBucket(p, cfg, true);
  if (p.action === "link") return { bucket, key: readKey(p, "key"), minutes: readLinkMinutes(p) };
  if (p.action === "delete") return { bucket, key: readDeleteKey(p) };
  if (p.action === "upload") {
    readWaitSeconds(p);
    readTimeoutMinutes(p);
    const local = resolveLocalFile(p.workdir, p.path);
    const key = uploadKey(local, p.key);
    return {
      bucket,
      key,
      rel: local.rel,
      sizeText: sizeText(local.size),
      modified: localTime(new Date(local.mtimeMs)),
      expect: { ...fileIdentity(local), key }
    };
  }
  throw new UserError("\u672A\u77E5\u7684\u9884\u68C0\u7C7B\u578B\u3002");
}
var METHODS = {
  "obs/prepare": prepare,
  "obs/ping": ping,
  "obs/list": list,
  "obs/link": presign,
  "obs/download": download,
  "obs/upload": upload,
  "obs/delete": remove,
  "job/status": jobStatus,
  "job/cancel": jobCancel
};
var inflight = /* @__PURE__ */ new Set();
async function handle(request) {
  const fn = METHODS[request.method];
  if (!fn) {
    reply({ jsonrpc: "2.0", id: request.id, error: { code: -32601, message: "Method not found" } });
    return;
  }
  try {
    const result = await fn(request);
    reply({ jsonrpc: "2.0", id: request.id, result });
  } catch (err) {
    if (err instanceof UserError && (err.userCode === "NO_SUCH_BUCKET" || err.userCode === "WRONG_REGION")) bucketServers.clear();
    const userErr = err instanceof UserError ? err : new UserError("\u63D2\u4EF6\u5185\u90E8\u9519\u8BEF\uFF1A" + String(err && err.message || err).split("\n")[0], "PLUGIN_INTERNAL");
    reply({ jsonrpc: "2.0", id: request.id, result: { __error: { message: userErr.message, errorCode: userErr.userCode } } });
  }
}
var rl = readline.createInterface({ input: process.stdin });
rl.on("line", (line) => {
  let request;
  try {
    request = JSON.parse(line);
  } catch {
    reply({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
    return;
  }
  if (!request || request.id === void 0) return;
  const done = handle(request);
  inflight.add(done);
  done.finally(() => inflight.delete(done));
});
rl.on("close", shutdown);
