import{r as s,j as e}from"./iframe-BkU53T4l.js";import{a as t,T as P}from"./TablePagination-Cux0OHTU.js";import{T as l}from"./Table-fzMlkQPt.js";import{T as d}from"./TableRow-DVC1N5Xf.js";import"./preload-helper-PPVm8Dsz.js";import"./TableCell-CY2w92Ww.js";import"./memoTheme-Cd9-de7r.js";import"./styled-99esNAQw.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-mFih2Rmq.js";import"./useSlot-BeKmRYat.js";import"./mergeSlotProps-CmYC7_5y.js";import"./useForkRef-ZxxzX6XQ.js";import"./KeyboardArrowRight-Dc69numE.js";import"./createSvgIcon-CK2F1zku.js";import"./SvgIcon-C69MZahl.js";import"./PaginationItem-DEI60ACf.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-Dj7FOKxw.js";import"./useTimeout-Bc3sD9XT.js";import"./TransitionGroupContext-BUU_X3zo.js";import"./useEventCallback-Cw--V-7I.js";import"./isFocusVisible-B8k4qzLc.js";import"./IconButton-inatZj9F.js";import"./CircularProgress-DhT-3VKf.js";import"./OutlinedInput-C5aG71vY.js";import"./useFormControl-BGp3QLtr.js";import"./formControlState-Dq1zat_P.js";import"./utils-DoM3o7-Q.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./debounce-Be36O1Ab.js";import"./MenuItem-DEfnbF-S.js";import"./List-BN27mwA2.js";import"./SelectFocusSourceContext-B1F6-rqN.js";import"./useSlotProps-BW3xkgL9.js";import"./Popover-DkScQWaS.js";import"./Portal-BwdJxTtw.js";import"./useTheme-Bog8EVdq.js";import"./utils-32PDFaga.js";import"./getReactElementRef-B7Cihi_P.js";import"./mergeSlotProps-ByUZQGmu.js";import"./Modal-DKgks7LR.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-BZ1rlJSg.js";import"./Fade-D_Yjrfap.js";import"./Paper-D6-M7E2V.js";import"./listItemIconClasses-BWL98Y3T.js";import"./listItemTextClasses-D_J2aVaO.js";import"./dividerClasses-qU9lkgJy.js";import"./Select-CNsow6nl.js";import"./useControlled-Bjt8x-CI.js";import"./index-DWUdtruP.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Pagination-H-2U45BP.js";import"./index-BFNa6pY7.js";import"./index-MVgG_W0q.js";import"./index-CnfOWSdq.js";import"./Tooltip-gAIzOL7L.js";import"./Button-BhmiHksV.js";import"./index-ohe2PDl2.js";import"./Box-B96LI_0l.js";import"./Grid-BLS0YqIg.js";import"./isMuiElement-DIX3yyPf.js";import"./styled-DWLxreUg.js";import"./Stack-D_M7tJ1g.js";import"./Container-B1P3NTXt.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-CMEW-4OJ.js";import"./FormHelperText-9t9vGiU9.js";import"./FormControlLabel-XAqmJ4E7.js";import"./Typography-bszYh8SQ.js";import"./Switch-DJ_a3kpi.js";import"./SwitchBase-CLViKF_8.js";import"./Radio-Bi6EJwV4.js";import"./RadioGroup-DyyovL-4.js";import"./FormGroup-C0b62G4_.js";import"./Divider-B3ft_z72.js";import"./Table-ELei31YM.js";import"./TableRow-Bou5m7Ac.js";const Mr={title:"Components/Table/TablePagination",component:t,tags:["autodocs"],args:{component:"div",count:50,page:0,rowsPerPage:10,rowsPerPageOptions:[5,10,25,{value:-1,label:"all"}],onPageChange:()=>null},parameters:{controls:{exclude:["align","padding","sortDirection","scope","size","variant"]}}},a={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})}},p={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(l,{role:"presentation",children:e.jsx(P,{children:e.jsx(d,{children:e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})})})})},args:{component:void 0}},i={render:r=>e.jsx(t,{...r}),args:{rowsPerPageOptions:[]}},n={render:r=>e.jsx(t,{...r}),args:{rowsPerPage:-1,rowsPerPageOptions:[-1]}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: (args: TablePaginationProps) => {
    const [page, setPage] = useState(args.page);
    useEffect(() => {
      setPage(args.page);
    }, [args.page]);
    return <TablePagination {...args} page={page} onPageChange={(event, page) => {
      setPage(page);
    }} />;
  }
}`,...a.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args: TablePaginationProps) => {
    const [page, setPage] = useState(args.page);
    useEffect(() => {
      setPage(args.page);
    }, [args.page]);
    return <Table role="presentation">
        <TableFooter>
          <TableRow>
            <TablePagination {...args} page={page} onPageChange={(event, page) => {
            setPage(page);
          }} />
          </TableRow>
        </TableFooter>
      </Table>;
  },
  args: {
    component: undefined
  }
}`,...p.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: (args: TablePaginationProps) => <TablePagination {...args} />,
  args: {
    rowsPerPageOptions: []
  }
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: (args: TablePaginationProps) => <TablePagination {...args} />,
  args: {
    rowsPerPage: -1,
    rowsPerPageOptions: [-1]
  }
}`,...n.parameters?.docs?.source}}};const Nr=["_TablePagination","_AsPartOfTable","_FixedRowsPerPage","_ShowAll"];export{p as _AsPartOfTable,i as _FixedRowsPerPage,n as _ShowAll,a as _TablePagination,Nr as __namedExportsOrder,Mr as default};
