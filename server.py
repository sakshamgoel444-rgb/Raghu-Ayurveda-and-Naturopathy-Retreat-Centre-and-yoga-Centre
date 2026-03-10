import http.server
import socketserver
import json
import os

PORT = 8080

class DemoBackendHandler(http.server.SimpleHTTPRequestHandler):
    def do_POST(self):
        # Handle our custom /api/book endpoint
        if self.path == '/api/book':
            # Read the POST data from the frontend
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            
            try:
                data = json.loads(post_data.decode('utf-8'))
                treatment_name = data.get('treatment', 'Unknown Treatment')
                
                # --- DEMO BACKEND LOGIC ---
                # This is where database saving, email sending, etc., would occur.
                print(f"\n" + "="*50)
                print(f"*** NEW BOOKING RECEIVED (BACKEND DEMO) ***")
                print(f"Treatment Requested : {treatment_name}")
                print(f"Status              : Processed Successfully")
                print(f"="*50 + "\n")
                
                # Send Success Response back to Frontend
                self.send_response(200)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                
                response = {
                    'status': 'success', 
                    'message': f'Demo backend received booking for {treatment_name}!'
                }
                self.wfile.write(json.dumps(response).encode('utf-8'))
                
            except json.JSONDecodeError:
                self.send_response(400)
                self.end_headers()
        else:
            # For any other POST requests
            super().do_POST()

# Switch working directory to serve the frontend files properly
os.chdir(os.path.dirname(os.path.abspath(__file__)))

with socketserver.TCPServer(("", PORT), DemoBackendHandler) as httpd:
    print(f"*** Demo Backend Server running at http://localhost:{PORT}")
    print(f"   Press Ctrl+C to stop.")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping server...")
