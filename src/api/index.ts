function launchServer(port: number = 3333) {
  const server = Bun.serve({
    port: port,
    routes: {
      '/api/v1/status': {
        GET: () => Response.json(null, { status: 204 }),
      },
    },
  });

  console.log(`Server running at ${server.url}`);
}

export { launchServer };
