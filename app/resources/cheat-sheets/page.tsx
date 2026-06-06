import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export const metadata = {
  title: 'DevOps Cheat Sheets - DevOps Hub',
  description: 'Quick reference cheat sheets for popular DevOps tools and commands',
};

export default function CheatSheetsPage() {
  const cheatSheets = [
    {
      name: 'Git Commands',
      description: 'Essential Git commands for version control',
      commands: [
        { cmd: 'git clone <url>', desc: 'Clone a repository' },
        { cmd: 'git branch <name>', desc: 'Create a new branch' },
        { cmd: 'git checkout <branch>', desc: 'Switch to a branch' },
        { cmd: 'git commit -m "msg"', desc: 'Commit changes' },
        { cmd: 'git push origin <branch>', desc: 'Push to remote' },
        { cmd: 'git pull origin <branch>', desc: 'Pull from remote' },
        { cmd: 'git merge <branch>', desc: 'Merge branch' },
        { cmd: 'git rebase <branch>', desc: 'Rebase onto branch' }
      ]
    },
    {
      name: 'Docker Commands',
      description: 'Common Docker commands for containerization',
      commands: [
        { cmd: 'docker build -t <tag> .', desc: 'Build an image' },
        { cmd: 'docker run <image>', desc: 'Run a container' },
        { cmd: 'docker ps', desc: 'List running containers' },
        { cmd: 'docker logs <container>', desc: 'View container logs' },
        { cmd: 'docker exec -it <container> bash', desc: 'Enter container shell' },
        { cmd: 'docker push <image>', desc: 'Push image to registry' },
        { cmd: 'docker pull <image>', desc: 'Pull image from registry' },
        { cmd: 'docker rm <container>', desc: 'Remove container' }
      ]
    },
    {
      name: 'Kubernetes Commands',
      description: 'Essential kubectl commands for Kubernetes',
      commands: [
        { cmd: 'kubectl apply -f file.yaml', desc: 'Apply configuration' },
        { cmd: 'kubectl get pods', desc: 'List all pods' },
        { cmd: 'kubectl describe pod <pod>', desc: 'Describe a pod' },
        { cmd: 'kubectl logs <pod>', desc: 'View pod logs' },
        { cmd: 'kubectl exec -it <pod> bash', desc: 'Execute command in pod' },
        { cmd: 'kubectl delete pod <pod>', desc: 'Delete a pod' },
        { cmd: 'kubectl port-forward <pod> 8080:80', desc: 'Forward port' },
        { cmd: 'kubectl rollout status <deployment>', desc: 'Check rollout status' }
      ]
    },
    {
      name: 'Terraform Commands',
      description: 'Common Terraform commands for IaC',
      commands: [
        { cmd: 'terraform init', desc: 'Initialize Terraform' },
        { cmd: 'terraform plan', desc: 'Preview changes' },
        { cmd: 'terraform apply', desc: 'Apply configuration' },
        { cmd: 'terraform destroy', desc: 'Destroy infrastructure' },
        { cmd: 'terraform validate', desc: 'Validate syntax' },
        { cmd: 'terraform fmt', desc: 'Format code' },
        { cmd: 'terraform state list', desc: 'List state resources' },
        { cmd: 'terraform output', desc: 'Show outputs' }
      ]
    },
    {
      name: 'Ansible Commands',
      description: 'Essential Ansible commands for automation',
      commands: [
        { cmd: 'ansible-playbook playbook.yml', desc: 'Run a playbook' },
        { cmd: 'ansible all -m ping', desc: 'Test connectivity' },
        { cmd: 'ansible-inventory --list', desc: 'List inventory' },
        { cmd: 'ansible-vault create file.yml', desc: 'Create encrypted file' },
        { cmd: 'ansible-playbook -e var=value playbook.yml', desc: 'Pass variables' },
        { cmd: 'ansible-playbook --syntax-check playbook.yml', desc: 'Check syntax' },
        { cmd: 'ansible-doc module', desc: 'Show module documentation' },
        { cmd: 'ansible all -m command -a "command"', desc: 'Run command on all hosts' }
      ]
    },
    {
      name: 'Prometheus Queries',
      description: 'Common PromQL queries for monitoring',
      commands: [
        { cmd: 'node_cpu_seconds_total', desc: 'CPU usage metric' },
        { cmd: 'node_memory_MemAvailable_bytes', desc: 'Available memory' },
        { cmd: 'rate(http_requests_total[5m])', desc: 'Request rate' },
        { cmd: 'histogram_quantile(0.95, latency)', desc: '95th percentile latency' },
        { cmd: 'up{job="prometheus"}', desc: 'Check if job is up' },
        { cmd: 'increase(errors_total[1h])', desc: 'Error increase per hour' },
        { cmd: 'topk(10, metric)', desc: 'Top 10 values' },
        { cmd: 'changes(metric[5m])', desc: 'Number of changes' }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            DevOps Cheat Sheets
          </h1>
          <p className="text-xl text-foreground/70">
            Quick reference guides for popular DevOps tools and commands
          </p>
        </div>

        {/* Cheat Sheets Grid */}
        <div className="space-y-8 mb-12">
          {cheatSheets.map((sheet) => (
            <Card key={sheet.name} className="bg-card border-border p-6">
              <h2 className="text-2xl font-bold text-foreground mb-2">{sheet.name}</h2>
              <p className="text-foreground/70 mb-6">{sheet.description}</p>
              
              <div className="space-y-3">
                {sheet.commands.map((item, index) => (
                  <div key={index} className="flex flex-col gap-1 p-3 bg-muted/50 rounded-lg border border-border">
                    <code className="text-sm font-mono text-primary overflow-x-auto">
                      {item.cmd}
                    </code>
                    <p className="text-xs text-foreground/70">{item.desc}</p>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Download Section */}
        <Card className="bg-card/50 border-border p-8 text-center mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-4">Need Offline Reference?</h2>
          <p className="text-foreground/70 mb-6">Download comprehensive cheat sheet PDFs for your favorite tools.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button variant="outline">Download All (PDF)</Button>
            <Button variant="outline">Print Version</Button>
          </div>
        </Card>

        {/* Related Resources */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Want More Details?</h2>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button asChild>
              <Link href="/guide">Read Complete Guide</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/tutorials">View Tutorials</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
