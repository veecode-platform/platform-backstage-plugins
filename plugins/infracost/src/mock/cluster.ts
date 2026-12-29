export const entityMock = {
    apiVersion: 'veecode.backstage.io/v1alpha1',
    kind: 'Cluster',
    metadata: {
      name: 'ec2-cluster-example',
      description: 'An ec2 example',
      annotations: {
        'github.com/project-slug': 'mock-org/ec2-cluster-example',
        'backstage.io/techdocs-ref': 'dir:.',
        'infracost/project': 'ec2-cluster-example'
      },
    },
    spec: {
      type: 'ec2',
      lifecycle: 'experimental',
      owner: 'group:default/admin',
    },
  };
