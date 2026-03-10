import test from 'ava';
import { start } from '../src/pipeline/index';
import { OpenClawAgent } from '../src/agent/index';
import { DockerContainer } from '../docker';
import { cleanDir, createDir, createDefaultProject } from './test-utils';

test.group('Forge Test Suite', t => {
  t.plan(1);

  before(async () => {
    await createDefaultProject();
    await createDir('project');
  });

  after(async () => {
    await cleanDir('project');
  });

  it('should start the pipeline', async t => {
    const agent = new OpenClawAgent();
    const container = await DockerContainer.create();

    const pipeline = await start(agent, container);
    await pipeline.run();

    t.pass();
  });
});