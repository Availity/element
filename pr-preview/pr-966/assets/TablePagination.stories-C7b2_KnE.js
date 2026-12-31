import{r as s,j as e}from"./iframe-DyHeT_5q.js";import{a as t,T as P}from"./TablePagination-D9lPg7Df.js";import{T as l}from"./Table-yYu5OlTR.js";import{T as d}from"./TableRow-CEHEfUI6.js";import"./preload-helper-PPVm8Dsz.js";import"./TableCell-BrOBp3wi.js";import"./memoTheme-Dnt2HRvC.js";import"./styled-Cet-vI6o.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-BlapLfRC.js";import"./useSlot-B6gUFe8V.js";import"./mergeSlotProps-C-PbtIAS.js";import"./useForkRef-BMjc2BkJ.js";import"./KeyboardArrowRight-Dh5DxHs7.js";import"./createSvgIcon-C12TXkzE.js";import"./SvgIcon-DTdM0dj6.js";import"./PaginationItem-4D4gBOom.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-bTp5jAxp.js";import"./useTimeout-IiCYoRGw.js";import"./TransitionGroupContext-CHrxNh6U.js";import"./useEventCallback-BjsNc7TO.js";import"./isFocusVisible-B8k4qzLc.js";import"./IconButton-CMXTykzE.js";import"./CircularProgress-Do18LOcg.js";import"./OutlinedInput-DodLaQ8M.js";import"./useFormControl-CIDeM0OO.js";import"./formControlState-Dq1zat_P.js";import"./utils-DoM3o7-Q.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./debounce-Be36O1Ab.js";import"./MenuItem-y8EPgWjw.js";import"./List-Qte_xbU5.js";import"./SelectFocusSourceContext-BCIq02yE.js";import"./useSlotProps-CII2xttG.js";import"./Popover-CERp8-iM.js";import"./Portal-CdmX6u-j.js";import"./useTheme-D1vd7knm.js";import"./utils-DwlMNNjj.js";import"./getReactElementRef-Ccp5kOJx.js";import"./mergeSlotProps-CMKSVCFD.js";import"./Modal-D4uXPdH7.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-CcTKlqVD.js";import"./Fade-D0cDXVDS.js";import"./Paper-B-fczD7D.js";import"./listItemIconClasses-BWL98Y3T.js";import"./listItemTextClasses-D_J2aVaO.js";import"./dividerClasses-qU9lkgJy.js";import"./Select-IfXORtmh.js";import"./useControlled-C4mubeow.js";import"./index-BWblzynr.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Pagination-D8trVoIo.js";import"./index-i1A7idDC.js";import"./index-MVgG_W0q.js";import"./index-Dt-aR_ii.js";import"./Tooltip-Dc26Ns7d.js";import"./Button-dzKcbPLY.js";import"./index-qewlvbN7.js";import"./Box-CnuGyfXC.js";import"./Grid-DbuDv3C7.js";import"./isMuiElement-D982bV0K.js";import"./styled-BJ75IswZ.js";import"./Stack-Dc_V6M9Q.js";import"./Container-xwG6gPBp.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-B_RC2Gt8.js";import"./FormHelperText-CKWJ9eqL.js";import"./FormControlLabel-C9kxjcYu.js";import"./Typography-oKlEE0mt.js";import"./Switch-CfJM33eX.js";import"./SwitchBase-aRufeXd9.js";import"./Radio-BnB-UaTZ.js";import"./RadioGroup-hHocvOI4.js";import"./FormGroup-DdjuaLRJ.js";import"./Divider-DsHb_Z5k.js";import"./Table-B2jOcNSf.js";import"./TableRow-BnC2RpHc.js";const Mr={title:"Components/Table/TablePagination",component:t,tags:["autodocs"],args:{component:"div",count:50,page:0,rowsPerPage:10,rowsPerPageOptions:[5,10,25,{value:-1,label:"all"}],onPageChange:()=>null},parameters:{controls:{exclude:["align","padding","sortDirection","scope","size","variant"]}}},a={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})}},p={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(l,{role:"presentation",children:e.jsx(P,{children:e.jsx(d,{children:e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})})})})},args:{component:void 0}},i={render:r=>e.jsx(t,{...r}),args:{rowsPerPageOptions:[]}},n={render:r=>e.jsx(t,{...r}),args:{rowsPerPage:-1,rowsPerPageOptions:[-1]}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
