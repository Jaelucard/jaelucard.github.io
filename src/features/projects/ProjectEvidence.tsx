import type { ProjectMedia } from './types';

const regressionSteps = [
  'Choose a test set and scoring rules',
  'Run the baseline and candidate',
  'Compare scores against a threshold',
  'Report the result to CI',
];

export function ProjectEvidence({ media }: { media: ProjectMedia }) {
  switch (media.kind) {
    case 'image':
      return <img className="dash" src={media.src} alt={media.alt} />;
    case 'tokens':
      return (
        <div className="example">
          <div className="tag">Estimated input tokens</div>
          <div className="bigvalue">−51.2%</div>
          <div className="bars">
            <span>Before</span><b /><strong>73,278</strong>
            <span>After</span><b /><strong>35,770</strong>
          </div>
        </div>
      );
    case 'regression':
      return (
        <div className="example">
          <p className="tag">Regression test</p>
          {regressionSteps.map((step, index) => (
            <div key={step} className="step"><b>{String(index + 1).padStart(2, '0')}</b>{step}</div>
          ))}
        </div>
      );
    case 'conversation':
      return (
        <div className="example">
          <div className="tag">Example conversation</div>
          <p className="say" lang="zh">删掉明天的会议</p>
          <p className="reply" lang="zh">明天有两个会议，你想删除哪一个？</p>
          <div className="entry" lang="zh">项目例会 <code>10:00</code></div>
          <div className="entry" lang="zh">设计评审会 <code>15:00</code></div>
        </div>
      );
    case 'ticket':
      return (
        <div className="example patch">
          <p className="tag">30 synthetic tickets</p>
          <div className="scores">
            <div><small>Baseline</small>151 <em>/ 180</em></div>
            <div><small>Candidate</small>152 <em>/ 180</em></div>
          </div>
          <p className="tag">Ticket PP40-020</p>
          <p className="ticket">Before buying a travel kettle, a customer asks which adapter it needs in Japan.</p>
          <div className="entry">Expected <code>other</code></div>
          <div className="entry">Baseline <code>other</code></div>
          <div className="entry failed">Candidate <code>status_update</code></div>
        </div>
      );
  }
}
