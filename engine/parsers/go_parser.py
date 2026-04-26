import tree_sitter_go as tsgo
from tree_sitter import Language, Parser

class GoParser:
    def __init__(self):
        self.language = Language(tsgo.language())
        self.parser = Parser(self.language)

    def parse(self, code: str):
        if isinstance(code, str):
            code = code.encode('utf8')
        tree = self.parser.parse(code)
        return tree

    def find_vulnerabilities(self, tree, code: str):
        # Placeholder for Go vulnerability detection
        # Let's find 'http.ListenAndServe' with ':0' or variable address
        vulnerabilities = []
        root_node = tree.root_node
        
        query = self.language.query("""
            (call_expression
                function: (selector_expression
                    operand: (identifier) @pkg
                    field: (field_identifier) @method)
                (#eq? @pkg "http")
                (#eq? @method "ListenAndServe")) @call
        """)
        
        captures = query.captures(root_node)
        for node, tag in captures:
            vulnerabilities.append({
                "type": "Insecure HTTP Server",
                "line": node.start_point[0] + 1,
                "confidence": "Low",
                "context": code.splitlines()[node.start_point[0]]
            })
            
        return vulnerabilities
